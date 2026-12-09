import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { company, industries, modules, resources } from '../content/nav'
import { images } from '../images'

const socials = [
  { name: 'LinkedIn', d: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z' },
  { name: 'X', d: 'M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z' },
  { name: 'YouTube', d: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.7 3.1z' },
  { name: 'Instagram', d: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z' },
]

function Clock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata', hour12: false }).format(new Date()))
    f(); const i = setInterval(f, 30000); return () => clearInterval(i)
  }, [])
  return <span className="tabular-nums">{t}</span>
}

function Newsletter() {
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true) }
  return done ? (
    <p className="rounded-full border border-credit/40 bg-credit/10 px-6 py-4 text-credit" role="status">You’re on the list. (Mock form: nothing was sent.)</p>
  ) : (
    <form onSubmit={submit} className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5 pl-5 transition focus-within:border-cyan/60">
      <label htmlFor="nl" className="sr-only">Work email</label>
      <input id="nl" type="email" required placeholder="you@company.com" className="min-w-0 flex-1 bg-transparent py-2 text-[15px] outline-none placeholder:text-fog/60" />
      <button className="btn-blue py-2.5">Subscribe</button>
    </form>
  )
}

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['35%', '0%'])
  const glow = useTransform(scrollYProgress, [0, 1], [0.2, 1])

  const cols = [
    { title: 'Platform', links: [...modules.map((m) => ({ to: `/platform/${m.slug}`, name: m.name })), { to: '/developers', name: 'Developers & API' }] },
    { title: 'Solutions', links: industries.map((i) => ({ to: `/solutions/${i.slug}`, name: i.name })) },
    { title: 'Resources', links: resources.filter((r) => r.to !== '/developers') },
    { title: 'Company', links: [...company, { to: '/pricing', name: 'Pricing' }] },
  ]

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/[0.07] bg-[linear-gradient(180deg,#050b1f,#030716)]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

      {/* Newsletter band */}
      <div className="wrap grid gap-10 border-b border-white/[0.07] py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#3dd9ff]" />The partner brief</p>
          <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">One email a month. <span className="serif text-cyan">Zero fluff.</span></h2>
          <p className="mt-2 text-fog">Tracking changes, fraud patterns and payout playbooks from 1,500+ programmes.</p>
        </div>
        <div className="lg:justify-self-end lg:w-full lg:max-w-md"><Newsletter /></div>
      </div>

      <div className="wrap grid gap-14 py-16 lg:grid-cols-[1.15fr_2fr]">
        <div>
          <img src="/images/brand/trackier-logo.avif" alt="Trackier" className="h-6 w-auto [filter:brightness(0)_invert(1)]" />
          <p className="mt-5 max-w-xs text-[15px] text-fog">Partner marketing, measured to the last click. Built in Gurugram for 1,500+ brands and networks in 45 countries.</p>
          <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px]">
            <span className="relative h-2 w-2"><span className="absolute inset-0 rounded-full bg-credit" /><span className="absolute inset-0 rounded-full bg-credit [animation:ping-soft_1.8s_ease-out_infinite]" /></span>
            All systems operational
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map((s) => (
              <a key={s.name} href="#" onClick={(e) => e.preventDefault()} aria-label={`Trackier on ${s.name}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-fog transition hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-cyan/10 hover:text-cyan">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d={s.d} /></svg>
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {([...images.compliance] as { src: string; alt?: string; name?: string }[]).slice(0, 4).map((c) => <img key={c.src} src={c.src} alt={c.alt || c.name} className="h-9 w-auto opacity-50 transition hover:opacity-90" loading="lazy" />)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">{c.title}</p>
              <ul className="space-y-3 text-[14.5px]">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="group inline-flex items-center gap-1 text-white/70 transition hover:text-white">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">{l.name}</span>
                      <ArrowUpRight size={12} className="opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Giant wordmark that rises in as you reach the end */}
      <div ref={ref} className="relative h-[19vw] overflow-hidden" aria-hidden>
        <motion.div style={{ y, opacity: glow }} className="pointer-events-none absolute inset-x-0 bottom-[-5vw] select-none text-center text-[22vw] font-semibold leading-none tracking-[-0.07em]">
          <span className="block bg-[linear-gradient(180deg,rgb(255_255_255/0.22)_10%,rgb(31_92_255/0.18)_55%,transparent_85%)] bg-clip-text text-transparent">trackier</span>
          <span className="absolute inset-0 block bg-[linear-gradient(105deg,transparent_40%,rgb(61_217_255/0.5)_50%,transparent_60%)] bg-[length:300%_100%] bg-clip-text text-transparent [animation:sheen_6s_ease-in-out_infinite]">trackier</span>
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_50%_100%_at_50%_100%,rgb(31_92_255/0.35),transparent_70%)]" />
      </div>

      <div className="relative border-t border-white/[0.07]">
        <div className="wrap flex flex-col gap-4 py-6 text-[13px] text-fog lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Mock rebuild for a job assignment. Not affiliated with or endorsed by Trackier or CloudStuff Technology Pvt Ltd.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Gurugram <Clock /> IST</span>
            <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-white">Terms</Link>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 transition hover:border-cyan/60 hover:text-cyan">
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
