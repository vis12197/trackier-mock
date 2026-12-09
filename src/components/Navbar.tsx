import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight, BookA, BookOpen, Briefcase, ChartColumn, Clapperboard, Cloud, CreditCard, CodeXml, Landmark, Layers, LifeBuoy, Lock, Mail,
  Megaphone, Network, Newspaper, Plane, ReceiptText, ShieldCheck, ShoppingBag, Sparkles, Trophy, Users, Workflow, type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

type Item = { to: string; name: string; line: string; icon: LucideIcon; art?: string; stat?: [string, string] }
type Menu = { key: string; label: string; items: Item[]; feature: { eyebrow: string; title: string; text: string; to: string; art: string; cta: string } }

const menus: Menu[] = [
  { key: 'platform', label: 'Platform',
    items: [
      { to: '/platform/marketing-analytics', name: 'Marketing Analytics', line: 'Live revenue by partner', icon: ChartColumn, art: 'analytics', stat: ['1B+', 'events tracked a month'] },
      { to: '/platform/campaign-management', name: 'Campaign Management', line: 'Offers, links and payouts', icon: Megaphone, art: 'campaigns', stat: ['5 min', 'to launch an offer'] },
      { to: '/platform/fraud-prevention', name: 'Fraud Prevention', line: 'Block bots before you pay', icon: ShieldCheck, art: 'fraud', stat: ['30+', 'fraud signals per click'] },
      { to: '/platform/automated-invoicing', name: 'Automated Invoicing', line: 'Payouts that calculate themselves', icon: ReceiptText, art: 'invoicing', stat: ['90%', 'less time on payouts'] },
      { to: '/platform/marketing-automation', name: 'Marketing Automation', line: 'Rules that run 24/7', icon: Workflow, art: 'automation', stat: ['2×', 'ROAS reported by customers'] },
      { to: '/developers', name: 'Developers & API', line: 'Postbacks, REST API, webhooks', icon: CodeXml, art: 'integrations', stat: ['700+', 'ready integrations'] },
    ],
    feature: { eyebrow: 'Platform overview', title: 'Five modules. One data layer.', text: 'Everything between the click and the payout.', to: '/platform', art: 'network', cta: 'Explore the platform' } },
  { key: 'solutions', label: 'Solutions',
    items: [
      { to: '/solutions/e-commerce', name: 'E-commerce', line: 'Pay for sales, not clicks', icon: ShoppingBag, art: 'invoicing', stat: ['+35%', 'conversions in week one'] },
      { to: '/solutions/fintech', name: 'Fintech', line: 'Reward verified customers', icon: Landmark, art: 'security', stat: ['<10s', 'from KYC to postback'] },
      { to: '/solutions/banking', name: 'Banking', line: 'Accounts, cards and loans', icon: CreditCard, art: 'security', stat: ['Live', 'reporting per product line'] },
      { to: '/solutions/travel', name: 'Travel', line: 'Long windows, cancellations', icon: Plane, art: 'campaigns', stat: ['90 days', 'attribution window'] },
      { to: '/solutions/saas', name: 'SaaS', line: 'Recurring commissions', icon: Cloud, art: 'automation', stat: ['12 mo', 'of recurring commission'] },
      { to: '/solutions/creators', name: 'Creators & influencers', line: 'Links and codes that pay', icon: Clapperboard, art: 'analytics', stat: ['1 link', 'per creator, every platform'] },
      { to: '/solutions/networks', name: 'Media & networks', line: 'White-label network platform', icon: Network, art: 'network', stat: ['1M+', 'conversions in a quarter'] },
    ],
    feature: { eyebrow: 'All industries', title: 'Same platform. Your payout rules.', text: 'See what we track and when partners get paid.', to: '/solutions', art: 'network', cta: 'Browse solutions' } },
  { key: 'resources', label: 'Resources',
    items: [
      { to: '/blogs', name: 'Blog', line: 'Guides for partner marketers', icon: BookOpen, art: 'integrations' },
      { to: '/case-studies', name: 'Case studies', line: 'Results, not promises', icon: Trophy, art: 'analytics' },
      { to: '/glossary', name: 'Glossary', line: 'Terms in plain words', icon: BookA, art: 'campaigns' },
      { to: '/knowledge-base', name: 'Knowledge base', line: 'Set-up help and how-tos', icon: LifeBuoy, art: 'automation' },
      { to: '/developers', name: 'Developers & API', line: 'Docs, samples, JSON', icon: CodeXml, art: 'integrations' },
    ],
    feature: { eyebrow: 'Latest guide', title: 'Server-side tracking: the 2027 guide', text: 'Keep every partner sale attributed as cookies fade.', to: '/blogs/server-side-tracking-guide', art: 'integrations', cta: 'Read the guide' } },
  { key: 'company', label: 'Company',
    items: [
      { to: '/who-we-are', name: 'Who we are', line: 'The team behind Trackier', icon: Users, art: 'network' },
      { to: '/careers', name: 'Careers', line: '5 open roles', icon: Briefcase, art: 'automation' },
      { to: '/newsroom', name: 'Newsroom', line: 'News & announcements', icon: Newspaper, art: 'campaigns' },
      { to: '/security-and-compliance', name: 'Security & compliance', line: 'ISO, GDPR, CCPA', icon: Lock, art: 'security' },
      { to: '/contact-us', name: 'Contact us', line: 'Sales, support, partners', icon: Mail, art: 'network' },
    ],
    feature: { eyebrow: 'We’re hiring', title: 'Build the future of partner marketing.', text: 'Engineering, product and success roles open.', to: '/careers', art: 'automation', cta: 'See open roles' } },
]

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null)
  const [hover, setHover] = useState<Item | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const closeT = useRef<number>(0)
  const loc = useLocation()

  useEffect(() => { setOpen(null); setPill(null); setDrawer(false) }, [loc.pathname])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.documentElement.style.overflow = drawer ? 'hidden' : '' }, [drawer])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setPill(null) } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])

  const show = (key: string, el: HTMLElement) => {
    window.clearTimeout(closeT.current)
    if (key !== open) setHover(null)
    setOpen(key)
    const nav = navRef.current!.getBoundingClientRect(), r = el.getBoundingClientRect()
    setPill({ left: r.left - nav.left, width: r.width })
  }
  const hide = () => { closeT.current = window.setTimeout(() => { setOpen(null); setPill(null) }, 140) }
  const menu = menus.find((m) => m.key === open)
  const art = hover?.art ?? menu?.feature.art

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5" onMouseLeave={hide} onMouseEnter={() => window.clearTimeout(closeT.current)}>
      <div className={`relative mx-auto flex h-16 max-w-[1320px] items-center justify-between rounded-full border px-4 transition-all duration-500 sm:px-6 ${scrolled || open ? 'border-white/10 bg-[#071030]/70 shadow-[0_20px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-2xl' : 'border-transparent'}`}>
        <Link to="/" aria-label="Trackier home" className="flex items-center">
          <img src="/images/brand/trackier-logo.avif" alt="Trackier" className="h-[22px] w-auto [filter:brightness(0)_invert(1)]" />
        </Link>

        <nav ref={navRef} className="relative hidden items-center lg:flex" aria-label="Main">
          {pill && <motion.span layoutId="nav-pill" className="absolute inset-y-0 rounded-full border border-white/10 bg-white/[0.07]" initial={false} animate={{ left: pill.left, width: pill.width }} transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
          {menus.map((m) => (
            <button key={m.key} onMouseEnter={(e) => show(m.key, e.currentTarget)} onFocus={(e) => show(m.key, e.currentTarget)}
              onClick={(e) => (open === m.key ? (setOpen(null), setPill(null)) : show(m.key, e.currentTarget))} aria-expanded={open === m.key} aria-haspopup="true"
              className={`relative z-10 flex items-center gap-1.5 rounded-full px-4 py-2 text-[14.5px] transition ${open === m.key ? 'text-white' : 'text-white/70 hover:text-white'}`}>
              {m.label}
              <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden className={`transition duration-300 ${open === m.key ? 'rotate-180 text-cyan' : 'opacity-50'}`}><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          ))}
          <NavLink to="/pricing" onMouseEnter={hide} className={({ isActive }) => `relative z-10 rounded-full px-4 py-2 text-[14.5px] transition ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>Pricing</NavLink>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/free-trial" className="btn px-4 py-2 text-white/80 hover:text-white">Free trial</Link>
          <Link to="/request-demo" className="btn-blue py-2.5">Book a demo</Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden" onClick={() => setDrawer(!drawer)} aria-label={drawer ? 'Close menu' : 'Open menu'} aria-expanded={drawer}>
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-white transition ${drawer ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-px w-4 bg-white transition ${drawer ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ opacity: 0, y: -10, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto mt-2 hidden max-w-[1320px] origin-top overflow-hidden rounded-[28px] border border-white/10 bg-[#071030]/85 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)] backdrop-blur-2xl lg:block">
            <div className="pointer-events-none absolute -top-24 left-1/4 h-48 w-1/2 rounded-full bg-blue/25 blur-3xl" />
            <motion.div key={menu.key} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}
              className="relative grid grid-cols-[1.75fr_1fr] gap-3 p-3">
              <div>
                <p className="px-4 pb-2 pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">{menu.label}</p>
                <div className="grid grid-cols-2 gap-1" onMouseLeave={() => setHover(null)}>
                  {menu.items.map((it) => {
                    const Icon = it.icon
                    return (
                      <Link key={it.to + it.name} to={it.to} onMouseEnter={() => setHover(it)} onFocus={() => setHover(it)}
                        className="group flex items-start gap-4 rounded-2xl p-3.5 transition hover:bg-white/[0.05]">
                        <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.01] text-fog transition duration-300 group-hover:border-blue/60 group-hover:from-blue group-hover:to-blue-dark group-hover:text-white group-hover:shadow-[0_8px_24px_-6px_#1f5cff]">
                          <Icon size={19} strokeWidth={1.6} />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 text-[15px] text-white">{it.name}<ArrowUpRight size={14} className="-translate-x-1 text-cyan opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" /></span>
                          <span className="mt-0.5 block text-[13.5px] text-fog">{it.line}</span>
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>

              {/* Live preview card: follows the hovered item */}
              <Link to={hover?.to ?? menu.feature.to} className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[22px] border border-white/10 bg-[#050b1f] p-6">
                <AnimatePresence initial={false}>
                  <motion.img key={art} src={`/images/3d/${art}.webp`} alt=""
                    initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 h-full w-full object-cover mix-blend-screen" />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b1f] via-[#050b1f]/55 to-transparent" />
                <motion.div key={hover?.name ?? 'feature'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="relative">
                  {hover?.stat ? (
                    <>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">{hover.name}</p>
                      <p className="mt-2 text-5xl font-medium tracking-[-0.04em]">{hover.stat[0]}</p>
                      <p className="text-fog">{hover.stat[1]}</p>
                    </>
                  ) : (
                    <>
                      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><Sparkles size={12} />{hover ? hover.name : menu.feature.eyebrow}</p>
                      <p className="mt-2 text-2xl font-medium leading-tight tracking-tight">{hover ? hover.line : menu.feature.title}</p>
                      {!hover && <p className="mt-1.5 text-[14px] text-fog">{menu.feature.text}</p>}
                    </>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 text-[14px] text-white/80 transition group-hover:gap-3 group-hover:text-cyan">{hover ? `Open ${hover.name}` : menu.feature.cta} <span aria-hidden>→</span></span>
                </motion.div>
              </Link>
            </motion.div>
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-7 py-3.5 text-[13px]">
              <span className="flex items-center gap-2 text-fog"><Layers size={14} className="text-cyan" />New: <span className="text-white">Trackier MCP</span>, ask AI about your campaigns</span>
              <Link to="/request-demo" className="text-white/80 hover:text-cyan">Book a 30-min demo →</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="fixed inset-x-3 bottom-3 top-[84px] z-40 overflow-y-auto rounded-[28px] border border-white/10 bg-[#071030]/95 px-5 pb-8 backdrop-blur-2xl lg:hidden">
            {menus.map((m) => (
              <details key={m.key} className="group border-b border-edge">
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-lg">{m.label}<span className="text-xl text-cyan transition group-open:rotate-45">+</span></summary>
                <div className="grid gap-1 pb-4">
                  {m.items.map((it) => { const Icon = it.icon; return (
                    <Link key={it.to + it.name} to={it.to} className="flex items-center gap-3 rounded-xl p-2.5 active:bg-white/5">
                      <span className="grid h-9 w-9 flex-none place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan"><Icon size={17} strokeWidth={1.6} /></span>
                      <span><span className="block">{it.name}</span><span className="text-[13px] text-fog">{it.line}</span></span>
                    </Link>
                  ) })}
                </div>
              </details>
            ))}
            <Link to="/pricing" className="block border-b border-edge py-5 text-lg">Pricing</Link>
            <div className="mt-6 grid gap-3"><Link to="/request-demo" className="btn-blue">Book a demo</Link><Link to="/free-trial" className="btn-ghost">Start free trial</Link></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
