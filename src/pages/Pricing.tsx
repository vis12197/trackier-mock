import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badges, CtaBlock, Faq, PageHero, Reveal, Section, SectionHead, useMeta } from '../kit'

type Cur = 'INR' | 'USD'
// Show INR by default to visitors in India (time zone or browser locale).
const guessCur = (): Cur => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    return tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta' || navigator.language.endsWith('-IN') ? 'INR' : 'USD'
  } catch { return 'USD' }
}
const fmt = (v: number, c: Cur) => (c === 'INR' ? '₹' + v.toLocaleString('en-IN') : '$' + v.toLocaleString('en-US'))

const plans = [
  { name: 'Starter', price: { USD: [99, 79], INR: [6999, 5599] }, line: 'For brands launching their first partner programme.', cta: 'Start free trial', to: '/free-trial',
    points: ['Up to 1M clicks / month', 'Unlimited partners', 'Real-time reports', 'Postback & pixel tracking', 'Email support'] },
  { name: 'Growth', price: { USD: [399, 319], INR: [27999, 22399] }, line: 'For teams scaling affiliates, creators and networks.', cta: 'Start free trial', to: '/free-trial', featured: true,
    points: ['Up to 20M clicks / month', 'Fraud prevention', 'Automated invoicing', 'Automation rules', 'White-label partner portal', 'Dedicated success manager'] },
  { name: 'Enterprise', price: null, line: 'For networks and global brands with custom needs.', cta: 'Talk to sales', to: '/request-demo',
    points: ['Unlimited volume', 'Custom domains & SSO', '99.99% uptime SLA', 'Data warehouse exports', 'Custom integrations', '24/7 priority support'] },
]

export default function Pricing() {
  useMeta('Pricing', 'Simple plans for brands, agencies and ad networks. 14-day free trial, no card needed.')
  const [yearly, setYearly] = useState(true)
  const [cur, setCur] = useState<Cur>(guessCur)
  return (
    <>
      <PageHero eyebrow="Pricing" title={['Pay for growth,', <span className="serif glow-text">not for seats.</span>]} lede="Every plan includes unlimited partners and users. 14-day free trial, no card needed." />
      <Section className="pt-0 lg:pt-0">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <div className="inline-flex rounded-full border border-edge p-1 text-sm" role="group" aria-label="Billing period">
            {(['Monthly', 'Yearly · save 20%'] as const).map((l, i) => (
              <button key={l} onClick={() => setYearly(i === 1)} aria-pressed={yearly === (i === 1)} className={`rounded-full px-5 py-2 transition ${yearly === (i === 1) ? 'bg-white text-night' : 'text-fog hover:text-white'}`}>{l}</button>
            ))}
          </div>
          <div className="inline-flex rounded-full border border-edge p-1 text-sm" role="group" aria-label="Currency">
            {([['INR', '₹ INR · India'], ['USD', '$ USD · Global']] as const).map(([c, l]) => (
              <button key={c} onClick={() => setCur(c)} aria-pressed={cur === c} className={`rounded-full px-5 py-2 transition ${cur === c ? 'bg-white text-night' : 'text-fog hover:text-white'}`}>{l}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className={`relative flex h-full flex-col rounded-3xl border p-8 lg:p-10 ${p.featured ? 'border-blue bg-gradient-to-b from-blue/25 to-transparent shadow-[0_40px_120px_-40px_#1f5cff]' : 'border-edge bg-white/[0.025]'}`}>
                {p.featured && <span className="absolute right-6 top-6 rounded-full bg-cyan px-3 py-1 font-mono text-[11px] text-night">Most popular</span>}
                <h2 className="text-2xl font-medium">{p.name}</h2>
                <p className="mt-2 min-h-[3rem] text-fog">{p.line}</p>
                <div className="mt-8 min-h-[6.5rem]">
                  {p.price ? (
                    <>
                      <p className="flex items-baseline gap-2">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span key={cur + (yearly ? 'y' : 'm')} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }}
                            className={`${cur === 'INR' ? 'text-5xl' : 'text-6xl'} font-medium tabular-nums tracking-[-0.05em]`}>{fmt(p.price[cur][yearly ? 1 : 0], cur)}</motion.span>
                        </AnimatePresence>
                        <span className="text-fog">/ month</span>
                      </p>
                      <p className="mt-2 text-[13px] text-fog">
                        {yearly ? `Billed ${fmt(p.price[cur][1] * 12, cur)} yearly` : 'Billed monthly'}{cur === 'INR' ? ' + 18% GST' : ''}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="serif text-6xl">Custom</p>
                      <p className="mt-2 text-[13px] text-fog">{cur === 'INR' ? 'INR contracts with GST invoicing' : 'Annual contracts, volume pricing'}</p>
                    </>
                  )}
                </div>
                <Link to={p.to} className={`${p.featured ? 'btn-blue' : 'btn-ghost'} mt-8`}>{p.cta}</Link>
                <ul className="mt-10 space-y-3 border-t border-edge pt-8">
                  {p.points.map((x) => <li key={x} className="flex gap-3"><span className="text-cyan">✓</span>{x}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {cur === 'INR' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-edge bg-white/[0.025] px-6 py-4 text-[14px] text-fog">
                {['Billed in INR from Gurugram', 'GST invoice with your GSTIN', 'Pay by UPI, NetBanking, cards or NEFT', 'TDS certificates accepted'].map((x) => (
                  <span key={x} className="flex items-center gap-2"><span className="text-cyan">✓</span>{x}</span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="mt-6 text-center text-[13px] text-fog">Prices are illustrative for this mock. Trackier quotes real prices on request.</p>
      </Section>
      <Section>
        <SectionHead center title={['Questions,', <span className="serif text-cyan">answered.</span>]} />
        <div className="mx-auto max-w-4xl">
          <Faq items={[
            { q: 'Is there a free trial?', a: 'Yes. Every plan starts with a 14-day trial with full features. No card needed.' },
            { q: 'What counts as a click?', a: 'Any tracked visit through a Trackier link. Impressions and postbacks are free.' },
            { q: 'Can I migrate from another tracker?', a: 'Our team moves your offers, partners and historical data for you, usually within a week.' },
            { q: 'Can I pay in rupees?', a: 'Yes. Indian companies are billed in INR with a GST invoice, and can pay by UPI, NetBanking, card or bank transfer.' },
            { q: 'Do you charge per partner or per user?', a: 'Never. Invite your whole team and as many partners as you like.' },
          ]} />
        </div>
      </Section>
      <Section className="pt-0 lg:pt-0"><Badges /></Section>
      <CtaBlock />
    </>
  )
}
