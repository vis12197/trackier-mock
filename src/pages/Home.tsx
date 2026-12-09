import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AiAssistant from '../components/AiAssistant'
import { ApiPlayground } from '../components/Code'
import { DashboardMock, JourneyMock, moduleMock } from '../components/mockups'
import { industries, modules } from '../content/nav'
import { homeFaq, industryBySlug, ratings, wall } from '../content/site'
import { Art, Badges, CtaBlock, Eyebrow, Faq, Lines, LogoMarquee, Reveal, SectionHead, Stats, useMeta } from '../kit'

gsap.registerPlugin(ScrollTrigger)
const AttributionCore = lazy(() => import('../components/three/AttributionCore'))

const feed = [
  ['Northline Coupons', 'Sale', '₹2,340'],
  ['Priya Creates', 'Sale', '₹1,180'],
  ['185.220.x.x', 'Bot blocked', ''],
  ['TechReview India', 'KYC verified', '₹1,200'],
  ['Mobupps', 'Install', '₹45'],
  ['Data-centre IP', 'Bot blocked', ''],
  ['Rewardly Cashback', 'Sale', '₹860'],
]

function LiveFeed() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((v) => v + 1), 1800); return () => clearInterval(t) }, [])
  const rows = [0, 1, 2].map((k) => feed[(i + k) % feed.length])
  return (
    <div className="w-[300px] rounded-2xl border border-white/10 bg-[#071030]/60 p-3 backdrop-blur-xl">
      <p className="flex items-center gap-2 px-2 pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fog">
        <span className="relative h-2 w-2"><span className="absolute inset-0 rounded-full bg-credit" /><span className="absolute inset-0 rounded-full bg-credit [animation:ping-soft_1.6s_ease-out_infinite]" /></span>
        Live attribution
      </p>
      <ul className="space-y-1.5">
        {rows.map(([who, what, amt], k) => (
          <motion.li key={`${i}-${k}`} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1 - k * 0.25, y: 0 }} transition={{ duration: 0.5 }}
            className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-[13px]">
            <span className="truncate">{who}</span>
            <span className={`ml-3 flex-none font-mono text-[11px] ${what === 'Bot blocked' ? 'text-danger' : 'text-credit'}`}>{what}{amt && ` · ${amt}`}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function Hero() {
  const [webgl, setWebgl] = useState(false)
  useEffect(() => {
    const c = document.createElement('canvas')
    const ok = !!(c.getContext('webgl2') || c.getContext('webgl'))
    setWebgl(ok && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_68%_45%,rgb(31_92_255/0.35),transparent_70%)]" />
      {webgl && <Suspense fallback={null}><AttributionCore className="absolute inset-0" /></Suspense>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-night via-night/80 to-transparent lg:h-48 lg:via-transparent" />
      <div className="wrap relative">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}><Eyebrow>Partner marketing platform</Eyebrow></motion.div>
        <Lines as="h1" delay={0.15} className="mega mt-6" lines={['Every click.', 'Every partner.', <span className="serif glow-text pr-3">Credited.</span>]} />
        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}>
            <p className="lede max-w-md">Track every affiliate, creator and network sale. Block the fake ones. Pay partners automatically.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/request-demo" className="btn-blue">Book a demo</Link>
              <Link to="/free-trial" className="btn-ghost">Start 14-day free trial</Link>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-fog"><span className="text-[#ffc247]">★★★★★</span><b className="font-medium text-white">4.7/5</b> on G2 · 1,500+ brands &amp; networks</p>
          </motion.div>
          <motion.div className="hidden lg:block" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 1 }}><LiveFeed /></motion.div>
        </div>
      </div>
    </section>
  )
}

/** Words light up as you scroll through the paragraph. */
function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const text = 'Partners drive a third of your revenue. Most of it is tracked in spreadsheets, paid on trust and quietly leaked to bots. Trackier measures every click, blocks the fake ones and pays the real ones automatically.'
  const words = text.split(' ')
  return (
    <section className="py-28 lg:py-44">
      <div className="wrap">
        <div className="mb-10"><Eyebrow>Why Trackier</Eyebrow></div>
        <p ref={ref} className="max-w-6xl text-[2rem] font-medium leading-[1.12] tracking-[-0.035em] sm:text-5xl lg:text-[4.1rem]">
          {words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={/bots|automatically|Trackier/.test(w)}>{w}</Word>)}
        </p>
      </div>
    </section>
  )
}
function Word({ children, p, range, accent }: { children: string; p: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const o = useTransform(p, range, [0.14, 1])
  return <motion.span style={{ opacity: o }} className={accent ? 'serif text-cyan' : ''}>{children} </motion.span>
}

/** Pinned horizontal tour of the five modules (vertical stack on mobile). */
function ModuleTour() {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!, dist = () => el.scrollWidth - window.innerWidth
      const tw = gsap.to(el, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: wrap.current, pin: true, scrub: 0.8, end: () => `+=${dist()}`, invalidateOnRefresh: true } })
      return () => { tw.scrollTrigger?.kill(); tw.kill() }
    })
    return () => mm.revert()
  }, [])
  return (
    <section ref={wrap} className="relative overflow-hidden py-24 lg:flex lg:h-screen lg:items-center lg:py-0">
      <div ref={track} className="flex flex-col gap-6 px-5 sm:px-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] lg:pr-[10vw]">
        <div className="flex flex-col justify-center lg:w-[34vw] lg:pr-10">
          <Eyebrow>The platform</Eyebrow>
          <Lines className="h2 mt-6" lines={['Five modules.', <span className="serif text-cyan">One source of truth.</span>]} />
          <p className="lede mt-6 max-w-md">Everything between the click and the payout, sharing the same data.</p>
          <p className="mt-10 hidden font-mono text-[12px] uppercase tracking-[0.16em] text-fog lg:block">Scroll →</p>
        </div>
        {modules.map((m, i) => (
          <Link key={m.slug} to={`/platform/${m.slug}`} className="card group relative flex flex-col overflow-hidden transition duration-500 hover:border-blue/50 lg:h-[76vh] lg:w-[min(62vw,780px)] lg:flex-row">
            <div className="relative h-64 lg:h-auto lg:w-[48%]">
              <Art name={m.art} className="absolute inset-0" />
              <span className="absolute left-6 top-5 font-mono text-[12px] text-fog">0{i + 1} / 05</span>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-8 p-7 lg:p-9">
              <div>
                <h3 className="text-3xl font-medium tracking-[-0.03em] lg:text-4xl">{m.name}</h3>
                <p className="mt-3 text-fog">{m.line}</p>
              </div>
              <div className="transition duration-700 group-hover:-translate-y-1">{moduleMock[m.slug]()}</div>
              <span className="inline-flex items-center gap-2 text-sm text-white/70 transition group-hover:gap-3 group-hover:text-cyan">Explore {m.name.toLowerCase()} <span aria-hidden>→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/** The dashboard tilts from 3D perspective to flat as it scrolls in. */
function Product() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [38, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1])
  return (
    <section className="relative overflow-x-clip py-24 lg:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-[60%] bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgb(31_92_255/0.3),transparent_70%)]" />
      <div className="wrap relative">
        <SectionHead center eyebrow="The product" title={['One screen', <span className="serif glow-text">your CFO will trust.</span>]} lede="Clicks, conversions, revenue and fraud from every partner, live." />
        <div style={{ perspective: 1400 }}>
          <motion.div ref={ref} style={{ rotateX, scale, opacity, transformOrigin: 'center top' }}><DashboardMock /></motion.div>
        </div>
      </div>
    </section>
  )
}

/** API + JSON: proof this is a platform you can integrate, not just a dashboard. */
function Developers() {
  const integ = ['Shopify', 'AppsFlyer', 'Adjust', 'Branch', 'Google Ads', 'Meta', 'HubSpot', 'Slack', 'BigQuery', 'Snowflake', 'Zapier', 'WooCommerce']
  return (
    <section className="relative overflow-x-clip py-24 lg:py-36">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgb(61_217_255/0.14),transparent_65%)]" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <Eyebrow>For developers</Eyebrow>
          <Lines className="h2 mt-6" lines={['One postback.', <span className="serif glow-text">Every partner, tracked.</span>]} />
          <p className="lede mt-6 max-w-md">Server-to-server postbacks, a REST reporting API, signed webhooks and 700+ ready integrations.</p>
          <ul className="mt-8 space-y-3 text-[15px]">
            {[['S2S postbacks', 'Cookieless, survives iOS and browser limits'], ['REST API', 'JSON reports, campaigns, partners, payouts'], ['Webhooks', 'Signed events the moment a sale is approved']].map(([t, d]) => (
              <li key={t} className="flex gap-3"><span className="mt-1 font-mono text-cyan">→</span><span><b className="font-medium">{t}</b> <span className="text-fog">· {d}</span></span></li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-2">
            {integ.map((n) => <span key={n} className="rounded-full border border-edge bg-white/[0.03] px-3 py-1.5 font-mono text-[12px] text-fog">{n}</span>)}
            <span className="rounded-full border border-cyan/40 px-3 py-1.5 font-mono text-[12px] text-cyan">+690 more</span>
          </div>
          <Link to="/developers" className="btn-ghost mt-10">Read the API docs →</Link>
        </div>
        <Reveal delay={0.15} className="min-w-0"><ApiPlayground /></Reveal>
      </div>
    </section>
  )
}

function Industries() {
  const [active, setActive] = useState(industries[0].slug)
  const ind = industryBySlug[active]
  return (
    <section className="py-24 lg:py-36">
      <div className="wrap">
        <SectionHead eyebrow="Solutions" title={['Your industry.', <span className="serif text-cyan">Your payout rules.</span>]} />
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ul className="border-t border-edge">
            {industries.map((i, n) => (
              <li key={i.slug} className="border-b border-edge">
                <Link to={`/solutions/${i.slug}`} onMouseEnter={() => setActive(i.slug)} onFocus={() => setActive(i.slug)}
                  className="group flex items-center justify-between gap-6 py-6 transition-colors">
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-[12px] text-fog">0{n + 1}</span>
                    <span className={`text-3xl font-medium tracking-[-0.035em] transition-all duration-500 sm:text-5xl ${active === i.slug ? 'translate-x-2 text-white' : 'text-white/35'}`}>{i.name}</span>
                  </span>
                  <span className={`grid h-11 w-11 flex-none place-items-center rounded-full border transition ${active === i.slug ? 'border-cyan bg-cyan text-night' : 'border-edge text-fog'}`} aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <p className="mb-5 text-2xl font-medium tracking-tight">{ind.title}</p>
                <JourneyMock events={ind.events} />
                <p className="mt-6"><span className="text-4xl font-medium tracking-tight text-cyan">{ind.stat.value}</span><span className="ml-3 text-fog">{ind.stat.label}</span></p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="overflow-hidden py-24 lg:py-36">
      <div className="wrap">
        <SectionHead center eyebrow="Customers" title={['Loved by teams who', <span className="serif glow-text">get paid on results.</span>]} />
        <div className="mx-auto mb-14 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-edge bg-edge sm:grid-cols-3">
          {ratings.map((r) => (
            <div key={r.site} className="bg-night px-6 py-5 text-center">
              <p className="text-4xl font-medium tracking-tight">{r.score}<span className="text-lg text-fog">/{r.of}</span></p>
              <p className="mt-2 flex items-center justify-center gap-0.5" aria-label={`${r.stars} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="relative text-[15px] text-white/15">★<span className="absolute inset-0 overflow-hidden text-[#ffc27a]" style={{ width: `${Math.max(0, Math.min(1, r.stars - i)) * 100}%` }}>★</span></span>
                ))}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">{r.site}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        {[wall.slice(0, 8), wall.slice(8)].map((row, n) => (
          <div key={n} className="group flex w-max gap-5 hover:[animation-play-state:paused]" style={{ animation: `marquee ${n ? 70 : 60}s linear infinite${n ? ' reverse' : ''}` }}>
            {[...row, ...row].map((t, i) => (
              <figure key={i} className="card flex w-[360px] flex-none flex-col p-7" aria-hidden={i >= row.length}>
                <blockquote className="flex-1 text-[17px] leading-snug tracking-tight"><span className="serif text-2xl text-cyan">“</span>{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-edge pt-4">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-gradient-to-br from-blue to-cyan text-[12px] font-medium">{t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                  <span><span className="block text-[14px]">{t.name}</span><span className="text-[12.5px] text-fog">{t.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <div className="wrap">
        <Reveal className="mt-16"><Badges /></Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  useMeta('Partner marketing platform', 'Track every affiliate, creator and network sale, block fake traffic and pay partners automatically.')
  return (
    <>
      <Hero />
      <section className="border-y border-edge py-10">
        <p className="mb-8 text-center font-mono text-[12px] uppercase tracking-[0.18em] text-fog">Trusted by 1,500+ brands, networks &amp; agencies</p>
        <LogoMarquee />
      </section>
      <Manifesto />
      <ModuleTour />
      <Product />
      <Developers />
      <AiAssistant />
      <section className="py-12"><div className="wrap"><Stats items={[{ value: '1B+', label: 'Events tracked a month' }, { value: '700+', label: 'Integrations' }, { value: '99.99%', label: 'Uptime' }, { value: '12.4%', label: 'Fake traffic caught on average' }]} /></div></section>
      <Industries />
      <Proof />
      <section className="py-24 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHead eyebrow="FAQ" title={['Frequently asked,', <span className="serif text-cyan">clearly answered.</span>]} />
          <Faq items={homeFaq} />
        </div>
      </section>
      <CtaBlock />
    </>
  )
}
