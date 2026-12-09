/** Interactive product dashboard (sample data): range switcher, hoverable bars, partner filter, live click ticker. */
import { AnimatePresence, motion, useAnimationControls, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

type Range = '24h' | '7d' | '30d'
const partners = [
  { name: 'Northline Coupons', share: 0.34, color: '#3dd9ff' },
  { name: 'TechReview India', share: 0.25, color: '#5b8cff' },
  { name: 'Priya Creates', share: 0.17, color: '#9b7bff' },
  { name: 'Rewardly Cashback', share: 0.14, color: '#22d38a' },
  { name: 'Mobupps', share: 0.1, color: '#ffc27a' },
]
// deterministic pseudo-random so the chart looks hand-made, not a perfect ramp
const wobble = (i: number, s: number) => Math.sin(i * 1.7 + s) * 0.08 + Math.sin(i * 0.43 + s * 2) * 0.06
const config: Record<Range, { n: number; label: (i: number) => string; base: number; clicks: number; conv: number; rev: number; fraud: number; d: [string, string, string, string] }> = {
  '24h': { n: 24, label: (i) => `${String(i).padStart(2, '0')}:00`, base: 68000, clicks: 612400, conv: 13760, rev: 16.3, fraud: 11.8, d: ['+4%', '+6%', '+7%', '−0.6%'] },
  '7d': { n: 7, label: (i) => ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'][i], base: 1580000, clicks: 4290000, conv: 96310, rev: 114.2, fraud: 12.1, d: ['+7%', '+11%', '+12%', '−1.4%'] },
  '30d': { n: 22, label: (i) => new Date(2026, 10, 18 + i).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), base: 2220000, clicks: 18400000, conv: 412880, rev: 489, fraud: 12.4, d: ['+9%', '+14%', '+18%', '−2.1%'] },
}
const inr = (v: number) => (v >= 1e7 ? `₹${(v / 1e7).toFixed(2)}Cr` : v >= 1e5 ? `₹${(v / 1e5).toFixed(1)}L` : `₹${Math.round(v).toLocaleString('en-IN')}`)
const compact = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : Math.round(v).toLocaleString('en-IN'))

/** Animates between numbers instead of snapping. */
function Tween({ value, format }: { value: number; format: (v: number) => string }) {
  const [v, setV] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const a = from.current, t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3)
      const cur = a + (value - a) * e
      setV(cur); from.current = cur
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <>{format(v)}</>
}


/** Trackier's fox, cut from their own hero art, peeking over the dashboard. Leans toward the cursor, blinks, hops and talks on interactions. */
function Fox({ show, say, onPoke }: { show: boolean; say: { t: string; k: number } | null; onPoke: () => void }) {
  const box = useRef<HTMLButtonElement>(null)
  const lean = useMotionValue(0)
  const s = useSpring(lean, { stiffness: 120, damping: 14 })
  const rotate = useTransform(s, [-1, 1], [-7, 7])
  const x = useTransform(s, [-1, 1], [-6, 6])
  const hop = useAnimationControls()
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = box.current?.getBoundingClientRect(); if (!r) return
      lean.set(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2))))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [lean])
  useEffect(() => { if (say) hop.start({ y: [0, -18, 0, -6, 0], transition: { duration: 0.6, times: [0, 0.35, 0.65, 0.82, 1], ease: 'easeOut' } }) }, [say, hop])

  return (
    <div className="pointer-events-none absolute bottom-full left-[5%] z-20 w-[clamp(170px,20vw,290px)] translate-y-[8.2%] sm:left-[47%]">
      <button ref={box} onClick={onPoke} aria-label="Trackier's fox. Click for a tip."
        className="pointer-events-auto block w-full cursor-pointer [clip-path:inset(-200px_-200px_0_-200px)]">
        <motion.div initial={{ y: '100%' }} animate={{ y: show ? '0%' : '100%' }} transition={{ type: 'spring', stiffness: 140, damping: 16, delay: show ? 0.5 : 0 }}>
          <motion.div animate={hop}>
            <motion.div style={{ rotate, x, transformOrigin: '60% 100%' }} whileHover={{ scale: 1.04 }} className="relative">
              <img src="/images/brand/fox.webp" alt="" width={518} height={271} className="block h-auto w-full select-none drop-shadow-[0_10px_24px_rgb(0_0_0/0.45)]" draggable={false} />
              {/* eyelid for blinking */}
              <motion.span className="absolute left-[80.8%] top-[42.5%] h-[11%] w-[4.4%] origin-top rounded-full bg-[#fe8240]"
                initial={{ scaleY: 0 }} animate={{ scaleY: [0, 0, 1, 0, 0, 1, 0] }} transition={{ duration: 5, times: [0, 0.6, 0.63, 0.66, 0.9, 0.93, 0.96], repeat: Infinity }} />
            </motion.div>
          </motion.div>
        </motion.div>
      </button>
      <AnimatePresence>
        {say && (
          <motion.p key={say.k} role="status" initial={{ opacity: 0, y: 8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.95 }} transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="absolute bottom-[58%] left-[92%] w-max max-w-[150px] sm:max-w-[230px] rounded-2xl rounded-bl-sm border border-white/15 bg-white px-3.5 py-2 text-[12.5px] font-medium leading-snug text-[#0a1433] shadow-[0_12px_40px_-8px_rgb(0_0_0/0.6)] sm:bottom-[55%] sm:left-[96%]">
            {say.t}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Dashboard() {
  const [range, setRange] = useState<Range>('30d')
  const [focus, setFocus] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const [live, setLive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const c = config[range]
  const [say, setSay] = useState<{ t: string; k: number } | null>(null)
  const tip = useRef(0)
  const speak = (t: string) => setSay({ t, k: Date.now() })
  useEffect(() => { if (!say) return; const id = setTimeout(() => setSay(null), 3400); return () => clearTimeout(id) }, [say])
  useEffect(() => { if (!inView) return; const id = setTimeout(() => speak('Psst… try 24h, 7d or 30d.'), 1500); return () => clearTimeout(id) }, [inView])
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    speak(`${range}: ${compact(config[range].clicks)} clicks. Every one tracked.`)
  }, [range])
  const poke = () => {
    const tips = ['Click a partner to filter the chart.', `Nobody fools this fox: ${config[range].fraud}% fake clicks blocked.`, 'Hover a bar for that day’s sales.']
    speak(tips[tip.current++ % tips.length])
  }
  const pickPartner = (i: number | null) => {
    setFocus(i)
    speak(i === null ? 'Back to all partners.' : `Sniffing out ${partners[i].name}: ${Math.round(partners[i].share * 100)}% of revenue.`)
  }

  // live click ticker while visible
  useEffect(() => {
    if (!inView) return
    const t = setInterval(() => setLive((x) => x + Math.round(40 + Math.random() * 90)), 900)
    return () => clearInterval(t)
  }, [inView])
  useEffect(() => { setLive(0); setHover(null) }, [range])

  const share = focus === null ? 1 : partners[focus].share
  const bars = useMemo(() => Array.from({ length: c.n }, (_, i) => {
    const trend = 0.45 + (i / (c.n - 1)) * 0.55
    return c.base * trend * (1 + wobble(i, range.length))
  }), [c, range])
  const max = Math.max(...bars)
  const color = focus === null ? null : partners[focus].color

  return (
    <div className="relative mt-[120px] sm:mt-[clamp(70px,9vw,120px)]">
    <Fox show={inView} say={say} onPoke={poke} />
    <div ref={ref} className="overflow-hidden rounded-3xl border border-white/10 bg-[#081230]/90 text-left shadow-[0_60px_160px_-40px_rgb(31_92_255/0.6)] backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <img src="/images/brand/trackier-logo.avif" alt="" className="h-4 w-auto [filter:brightness(0)_invert(1)]" />
          <span className="hidden font-mono text-[11px] text-fog sm:inline">/ dashboard{focus !== null && <span className="text-white"> / {partners[focus].name}</span>}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-credit sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-credit" />live</span>
          <div className="relative flex rounded-full bg-white/[0.05] p-0.5 font-mono text-[11px]" role="group" aria-label="Date range">
            {(['24h', '7d', '30d'] as Range[]).map((r) => (
              <button key={r} onClick={() => setRange(r)} aria-pressed={range === r} className={`relative rounded-full px-3 py-1 transition ${range === r ? 'text-white' : 'text-fog hover:text-white'}`}>
                {range === r && <motion.span layoutId="range-pill" className="absolute inset-0 rounded-full bg-blue shadow-[0_0_16px_-2px_#1f5cff]" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                <span className="relative">{r}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-4">
        {[
          { k: 'Clicks', v: c.clicks * share + live * share, f: compact, d: c.d[0] },
          { k: 'Conversions', v: c.conv * share, f: (x: number) => Math.round(x).toLocaleString('en-IN'), d: c.d[1] },
          { k: 'Revenue', v: c.rev * 1e5 * share, f: inr, d: c.d[2] },
          { k: 'Fraud blocked', v: focus === null ? c.fraud : [4.1, 9.8, 2.2, 18.6, 7.4][focus], f: (x: number) => `${x.toFixed(1)}%`, d: c.d[3] },
        ].map((m) => (
          <div key={m.k} className="bg-[#081230] p-5">
            <p className="text-[12px] text-fog">{m.k}</p>
            <p className="mt-1 text-2xl font-medium tracking-tight tabular-nums"><Tween value={m.v} format={m.f} /></p>
            <p className="mt-1 font-mono text-[11px] text-credit">{m.d} <span className="text-fog">vs prev.</span></p>
          </div>
        ))}
      </div>

      <div className="grid gap-px bg-white/[0.06] lg:grid-cols-[1.6fr_1fr]">
        <div className="bg-[#081230] p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[12px] text-fog">Revenue · {range === '24h' ? 'by hour' : 'by day'}</p>
            {focus !== null && <button onClick={() => pickPartner(null)} className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-fog hover:text-white">clear filter ×</button>}
          </div>
          <div className="relative flex h-44 items-end gap-[3px] sm:gap-1.5" onMouseLeave={() => setHover(null)}>
            {bars.map((b, i) => {
              const h = (b / max) * 100
              return (
                <div key={`${range}-${i}`} className="group relative flex h-full flex-1 cursor-crosshair items-end" onMouseEnter={() => setHover(i)}>
                  <motion.span
                    initial={{ height: 0 }} animate={{ height: inView ? `${h}%` : 0 }} transition={{ duration: 0.7, delay: inView ? i * 0.02 : 0, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full overflow-hidden rounded-t bg-white/[0.07]"
                    style={{ opacity: hover === null || hover === i ? 1 : 0.45 }}>
                    <motion.span className="absolute inset-x-0 bottom-0 rounded-t" animate={{ height: `${share * 100}%` }} transition={{ duration: 0.5 }}
                      style={{ background: color ? color : 'linear-gradient(to top, rgb(31 92 255 / 0.5), #3dd9ff)', boxShadow: hover === i ? `0 0 18px ${color ?? '#3dd9ff'}` : 'none' }} />
                  </motion.span>
                </div>
              )
            })}
            <AnimatePresence>
              {hover !== null && (
                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}
                  className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-white/10 bg-[#050b1f]/95 px-3 py-2 text-[12px] shadow-xl"
                  style={{ left: `${((hover + 0.5) / bars.length) * 100}%` }}>
                  <p className="font-mono text-[10.5px] text-fog">{c.label(hover)}</p>
                  <p className="font-medium tabular-nums">{inr(bars[hover] * share)}</p>
                  <p className="font-mono text-[10.5px] text-credit">{Math.round((bars[hover] * share) / 236).toLocaleString('en-IN')} sales</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-fog/70"><span>{c.label(0)}</span><span>{c.label(c.n - 1)}</span></div>
        </div>

        <div className="bg-[#081230] p-5">
          <p className="mb-3 flex items-center justify-between text-[12px] text-fog">Top partners <span className="font-mono text-[10.5px]">click to filter</span></p>
          <ul className="space-y-1">
            {partners.map((p, i) => {
              const active = focus === i
              return (
                <li key={p.name}>
                  <button onClick={() => pickPartner(active ? null : i)} aria-pressed={active}
                    className={`w-full rounded-lg px-2 py-2 text-left text-[13px] transition ${active ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'} ${focus !== null && !active ? 'opacity-50' : ''}`}>
                    <span className="flex justify-between"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name}</span><span className="font-mono text-fog">{Math.round(p.share * 100)}%</span></span>
                    <span className="mt-1.5 block h-1 rounded-full bg-white/10">
                      <motion.span className="block h-full rounded-full" initial={{ width: 0 }} animate={{ width: inView ? `${(p.share / 0.34) * 92}%` : 0 }} transition={{ duration: 0.9, delay: 0.2 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                        style={{ background: active ? p.color : 'linear-gradient(90deg,#1f5cff,#3dd9ff)' }} />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
    </div>
  )
}
