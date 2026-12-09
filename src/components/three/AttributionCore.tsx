/**
 * "Attribution Core": the WebGL hero.
 * Thousands of partner clicks spiral in from the edge of the frame toward a glowing core
 * (the attribution engine). ~12% are bots: grey, they hit the fraud shield and are flung back out.
 * Real clicks brighten from blue to cyan as they get closer to conversion and flash when credited.
 * Everything moves on the GPU (one draw call for all particles).
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const vert = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  attribute vec3 aDir;
  attribute vec4 aSeed; // speed, phase, swirl, isBot
  varying float vHeat;
  varying float vBot;
  varying float vAlpha;

  vec3 rotateAxis(vec3 p, vec3 axis, float a) {
    return mix(dot(axis, p) * axis, p, cos(a)) + cross(axis, p) * sin(a);
  }

  void main() {
    float speed = aSeed.x, phase = aSeed.y, swirl = aSeed.z, bot = aSeed.w;
    float t = fract(uTime * speed + phase);
    float R = 12.0, rCore = 0.6, rShield = 2.35;
    float r;
    if (bot > 0.5) {
      // inbound to the shield, then bounced back out fast
      float k = t < 0.62 ? t / 0.62 : 1.0 - (t - 0.62) / 0.38;
      r = mix(R, rShield, pow(k, 1.6));
    } else {
      r = mix(R, rCore, pow(t, 0.85));
    }
    vec3 axis = normalize(cross(aDir, vec3(0.0, 1.0, 0.25)));
    vec3 p = rotateAxis(aDir, axis, swirl * (1.0 - r / R) * 3.2) * r;
    p.y *= 0.62; // flatten into a disc-ish galaxy so it reads well behind text
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vHeat = bot > 0.5 ? 0.0 : smoothstep(R, rCore, r);
    vBot = bot;
    vAlpha = smoothstep(0.0, 0.18, t) * (bot > 0.5 ? 0.45 : smoothstep(1.0, 0.95, t)) * (0.35 + 0.65 * vHeat);
    float size = bot > 0.5 ? 1.8 : mix(1.4, 3.6, vHeat * vHeat);
    gl_PointSize = size * uPixel * (9.0 / -mv.z);
  }
`
const frag = /* glsl */ `
  varying float vHeat;
  varying float vBot;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    vec3 blue = vec3(0.12, 0.36, 1.0);
    vec3 cyan = vec3(0.45, 0.92, 1.0);
    vec3 white = vec3(1.0);
    vec3 col = mix(blue, cyan, smoothstep(0.35, 0.85, vHeat));
    col = mix(col, white, smoothstep(0.93, 1.0, vHeat));
    col = mix(col, vec3(0.42, 0.46, 0.55), vBot);
    gl_FragColor = vec4(col * (0.8 + vHeat * 1.1), soft * vAlpha);
  }
`

function Particles({ count }: { count: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { gl } = useThree()
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const dir = new Float32Array(count * 3)
    const seed = new Float32Array(count * 4)
    let s = 20261210
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
    // partner streams: each source is a direction on a tilted ring; clicks leave it in a tight bundle
    const SOURCES = 7
    const src = Array.from({ length: SOURCES }, (_, k) => {
      const a = (k / SOURCES) * Math.PI * 2 + rnd() * 0.4
      return [Math.cos(a), (rnd() - 0.5) * 0.5, Math.sin(a)]
    })
    for (let i = 0; i < count; i++) {
      const bot = rnd() < 0.12 ? 1 : 0
      let x: number, y: number, z: number
      if (bot) {
        const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2, q = Math.sqrt(1 - u * u)
        x = q * Math.cos(th); y = u; z = q * Math.sin(th)
      } else {
        const sv = src[i % SOURCES], sp = 0.07 + rnd() * rnd() * 0.22
        x = sv[0] + (rnd() - 0.5) * sp * 2; y = sv[1] + (rnd() - 0.5) * sp * 2; z = sv[2] + (rnd() - 0.5) * sp * 2
      }
      const l = Math.hypot(x, y, z)
      dir.set([x / l, y / l, z / l], i * 3)
      seed.set([bot ? 0.08 + rnd() * 0.04 : 0.03 + rnd() * 0.035, rnd(), bot ? 0.3 : 1.5 + (i % SOURCES) * 0.05, bot], i * 4)
    }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    g.setAttribute('aDir', new THREE.BufferAttribute(dir, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4))
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 14)
    return g
  }, [count])
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixel: { value: gl.getPixelRatio() } }), [gl])
  useFrame((_, dt) => { if (mat.current) mat.current.uniforms.uTime.value += Math.min(dt, 0.05) })
  return (
    <points geometry={geo}>
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function Core() {
  const shell = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)
  const rings = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (shell.current) { shell.current.rotation.y = t * 0.18; shell.current.rotation.x = t * 0.07 }
    if (inner.current) inner.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.045)
    if (rings.current) rings.current.children.forEach((c, i) => { c.rotation.z = t * (0.15 + i * 0.08) * (i % 2 ? -1 : 1) })
  })
  return (
    <group>
      <mesh ref={inner}>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshBasicMaterial color={new THREE.Color(0.3, 0.62, 1.1)} toneMapped={false} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#6f9bff" wireframe transparent opacity={0.4} toneMapped={false} />
      </mesh>
      {/* fraud shield */}
      <mesh>
        <sphereGeometry args={[2.35, 64, 32]} />
        <shaderMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending}
          vertexShader={`varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`}
          fragmentShader={`varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 3.0); gl_FragColor = vec4(vec3(0.2,0.5,1.0)*f*0.9, f*0.6); }`} />
      </mesh>
      <group ref={rings}>
        {[2.35, 3.3, 4.6].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + (i - 1) * 0.35, i * 0.6, 0]}>
            <torusGeometry args={[r, i === 0 ? 0.006 : 0.004, 8, 200]} />
            <meshBasicMaterial color={i === 0 ? '#3dd9ff' : '#2b5cff'} transparent opacity={i === 0 ? 0.6 : 0.3} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer, camera }) => {
    if (!g.current) return
    const sy = Math.min(window.scrollY / window.innerHeight, 1.5)
    g.current.rotation.y += (pointer.x * 0.35 + sy * 0.9 - g.current.rotation.y) * 0.04
    g.current.rotation.x += (-pointer.y * 0.2 + 0.32 - g.current.rotation.x) * 0.04
    camera.position.z = 9 - sy * 2.6
    camera.updateProjectionMatrix()
  })
  return <group ref={g}>{children}</group>
}

export default function AttributionCore({ className = '' }: { className?: string }) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, mobile ? 1.5 : 1.75]}
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
        frameloop="always"
      >
        <Rig>
          <group position={[mobile ? 0.6 : 2.6, mobile ? 3.4 : 0.2, 0]} scale={mobile ? 0.62 : 1}>
            <Core />
            <Particles count={mobile ? 4000 : 14000} />
          </group>
        </Rig>
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.9} luminanceThreshold={0.32} luminanceSmoothing={0.3} mipmapBlur radius={0.7} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
