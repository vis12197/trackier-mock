import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { images } from './images'

export function useMeta(title: string, desc?: string) {
  useEffect(() => {
    document.title = `${title} | Trackier (mock)`
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc)
  }, [title, desc])
}

const ease = [0.16, 1, 0.3, 1] as const

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, className = '', y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1, ease, delay }}>
      {children}
    </motion.div>
  )
}

/** Headline whose lines slide up out of a mask, one after another. */
export function Lines({ lines, className = '', as: Tag = 'h2', delay = 0 }: { lines: ReactNode[]; className?: string; as?: 'h1' | 'h2' | 'p'; delay?: number }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  // observe the (unclipped) wrapper, not the masked lines, or they never count as visible
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const show = reduce || inView
  return (
    <div ref={ref}>
      <Tag className={className}>
        {lines.map((l, i) => (
          <span key={i} className="reveal-line">
            <motion.span initial={reduce ? false : { y: '105%' }} animate={show ? { y: 0 } : { y: '105%' }} transition={{ duration: 1.1, ease, delay: delay + i * 0.09 }}>{l}</motion.span>
          </span>
        ))}
      </Tag>
    </div>
  )
}

/** A 3D render (generated). Falls back to a CSS glow orb if the file is missing. */
export function Art({ name, className = '', alt = '' }: { name: string; className?: string; alt?: string }) {
  const [ok, setOk] = useState(true)
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgb(31_92_255/0.45),transparent_60%)]" />
      {ok ? (
        <img src={`/images/3d/${name}.webp`} alt={alt} loading="lazy" onError={() => setOk(false)} className="relative h-full w-full object-cover mix-blend-screen" />
      ) : (
        <div className="absolute left-1/2 top-1/2 h-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#b9ccff,#1f5cff_45%,#050b1f_75%)] shadow-[0_0_120px_20px_rgb(31_92_255/0.35)]" />
      )}
    </div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#3dd9ff]" />{children}</p>
}

/** Inner-page hero: big type over a soft blue glow and a faint grid. */
export function PageHero({ eyebrow, title, lede, actions, visual, crumbs }: {
  eyebrow?: string; title: ReactNode[]; lede?: string; actions?: ReactNode; visual?: ReactNode; crumbs?: { label: string; to?: string }[]
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_70%_20%,rgb(31_92_255/0.28),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
      <div className={`wrap relative grid items-center gap-14 ${visual ? 'lg:grid-cols-[1.05fr_0.95fr]' : ''}`}>
        <div>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[12px] uppercase tracking-[0.16em] text-fog">
              <Link to="/" className="hover:text-white">Home</Link>
              {crumbs.map((c) => <span key={c.label}> / {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}</span>)}
            </nav>
          )}
          {eyebrow && !crumbs && <div className="mb-6"><Eyebrow>{eyebrow}</Eyebrow></div>}
          <Lines as="h1" className="h1 max-w-4xl" lines={title} />
          {lede && <Reveal delay={0.25}><p className="lede mt-7 max-w-xl">{lede}</p></Reveal>}
          {actions && <Reveal delay={0.35}><div className="mt-9 flex flex-wrap gap-3">{actions}</div></Reveal>}
        </div>
        {visual && <Reveal delay={0.2}>{visual}</Reveal>}
      </div>
    </section>
  )
}

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`relative py-24 lg:py-36 ${className}`}><div className="wrap">{children}</div></section>
}

export function SectionHead({ eyebrow, title, lede, center }: { eyebrow?: string; title: ReactNode[]; lede?: string; center?: boolean }) {
  return (
    <div className={`mb-16 lg:mb-20 ${center ? 'mx-auto text-center' : ''} max-w-4xl`}>
      {eyebrow && <div className="mb-6"><Eyebrow>{eyebrow}</Eyebrow></div>}
      <Lines className="h2" lines={title} />
      {lede && <Reveal delay={0.2}><p className={`lede mt-6 max-w-2xl ${center ? 'mx-auto' : ''}`}>{lede}</p></Reveal>}
    </div>
  )
}

/** Real client logos, turned white, scrolling forever. */
export function LogoMarquee({ count = 28, slow }: { count?: number; slow?: boolean }) {
  const logos = images.clients.slice(0, count)
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className={`flex w-max items-center gap-16 ${slow ? 'marquee-slow' : 'marquee'}`}>
        {[...logos, ...logos].map((l, i) => (
          <img key={i} src={l.src} alt={i < logos.length ? l.name : ''} aria-hidden={i >= logos.length} loading="lazy"
            className="h-8 w-auto max-w-[140px] object-contain opacity-55 [filter:brightness(0)_invert(1)] transition hover:opacity-100" />
        ))}
      </div>
    </div>
  )
}

/** Real G2 / award / compliance badges, on light chips so their colours read on dark. */
export function Badges({ which = 'all' }: { which?: 'all' | 'g2' | 'awards' | 'compliance' }) {
  type B = { src: string; alt?: string; name?: string }
  // G2 badges are full-colour (need a light tile); award + compliance marks are white line art (need a dark tile)
  const light = (which === 'all' || which === 'g2' ? images.g2 : []) as B[]
  const dark = (which === 'all' ? images.awards : which === 'awards' || which === 'compliance' ? images[which] : []) as B[]
  const tile = 'grid h-28 w-28 place-items-center rounded-2xl p-3 sm:h-32 sm:w-32'
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {light.map((b) => <div key={b.src} className={`${tile} bg-white`}><img src={b.src} alt={b.alt || b.name} loading="lazy" className="max-h-full max-w-full object-contain" /></div>)}
      {dark.map((b) => <div key={b.src} className={`${tile} border border-white/10 bg-gradient-to-b from-[#13235a] to-[#0a1430]`}><img src={b.src} alt={b.alt || b.name} loading="lazy" className="max-h-full max-w-full object-contain" /></div>)}
    </div>
  )
}

/** Number that counts up when visible. Accepts strings like "1B+", "99.99%", "700+". */
export function Counter({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/)
  const [shown, setShown] = useState(m ? m[1] + '0' + m[3] : value)
  useEffect(() => {
    if (!inView || !m) return
    const target = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length
    const t0 = performance.now(), dur = 1600
    let raf = 0
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4)
      const v = (target * e).toFixed(dec)
      setShown(m[1] + (m[2].includes(',') ? Number(v).toLocaleString('en-IN') : v) + m[3])
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref} className={`tabular-nums ${className}`}>{shown}</span>
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-edge bg-edge lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="bg-night p-7 sm:p-9">
          <Counter value={s.value} className="block text-4xl font-medium tracking-[-0.04em] sm:text-5xl" />
          <p className="mt-2 text-[15px] text-fog">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

export function CtaBlock({ title = ['See it on your', <span className="serif glow-text">own campaigns.</span>], text = 'A 30-minute walkthrough with a partner-marketing specialist. No slides.' }: { title?: ReactNode[]; text?: string }) {
  return (
    <section className="relative overflow-hidden py-32 lg:py-44">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(31_92_255/0.45),transparent_62%)] blur-2xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
      <div className="wrap relative text-center">
        <Lines className="mega mx-auto max-w-5xl" lines={title} />
        <Reveal delay={0.2}><p className="lede mx-auto mt-8 max-w-lg">{text}</p></Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/request-demo" className="btn-blue">Book a demo</Link>
            <Link to="/free-trial" className="btn-ghost">Start 14-day free trial</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-edge border-y border-edge">
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium tracking-tight">
            {f.q}
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full border border-edge text-cyan transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-3xl text-fog">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-5 text-[17px] text-fog [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-white [&_a]:text-cyan">{children}</div>
}

/** A row of linked tiles with an arrow. */
export function LinkTiles({ items, cols = 3 }: { items: { title: string; text?: string; to: string; meta?: string; visual?: ReactNode }[]; cols?: 2 | 3 | 4 }) {
  const c = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[cols]
  return (
    <div className={`grid gap-5 ${c}`}>
      {items.map((it, i) => (
        <Reveal key={it.to + it.title} delay={(i % cols) * 0.06}>
          <Link to={it.to} className="card group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-blue/60 hover:bg-white/[0.05]">
            {it.visual && <div className="border-b border-edge">{it.visual}</div>}
            <div className="flex flex-1 flex-col p-7">
              {it.meta && <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-cyan">{it.meta}</p>}
              <h3 className="text-xl font-medium tracking-tight">{it.title}</h3>
              {it.text && <p className="mt-2 flex-1 text-[15px] text-fog">{it.text}</p>}
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 transition group-hover:gap-3 group-hover:text-cyan">Read more <span aria-hidden>→</span></span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}
