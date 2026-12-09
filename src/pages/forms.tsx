import { useState, type FormEvent, type ReactNode } from 'react'
import { DashboardMock } from '../components/mockups'
import { Badges, LogoMarquee, PageHero, useMeta } from '../kit'

function Field({ label, name, type = 'text', required = true, children }: { label: string; name: string; type?: string; required?: boolean; children?: ReactNode }) {
  const cls = 'mt-2 w-full rounded-xl border border-edge bg-white/[0.04] px-4 py-3 text-white placeholder:text-fog/60 outline-none transition focus:border-cyan focus:bg-white/[0.06]'
  return (
    <label className="block text-[14px] text-fog">
      {label}{required && <span className="text-cyan"> *</span>}
      {children ? <select name={name} required={required} className={cls} defaultValue="">{children}</select>
        : type === 'textarea' ? <textarea name={name} required={required} rows={4} className={cls} />
        : <input name={name} type={type} required={required} className={cls} />}
    </label>
  )
}

function LeadForm({ kind }: { kind: 'demo' | 'trial' | 'contact' }) {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true) }
  if (sent) return (
    <div className="card p-10 text-center" role="status">
      <p className="serif text-5xl text-cyan">Thank you.</p>
      <p className="mt-4 text-fog">This is a mock site, so nothing was sent. On the real site a specialist would reply within one business day.</p>
    </div>
  )
  return (
    <form onSubmit={submit} className="card space-y-5 p-7 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="first" />
        <Field label="Last name" name="last" />
      </div>
      <Field label="Work email" name="email" type="email" />
      <Field label="Company" name="company" />
      {kind !== 'contact' ? (
        <Field label="What do you run?" name="type">
          <option value="" disabled>Choose one</option>
          <option>Brand / advertiser</option><option>Ad network</option><option>Agency</option><option>Creator programme</option>
        </Field>
      ) : <Field label="How can we help?" name="message" type="textarea" />}
      <button className="btn-blue w-full">{kind === 'trial' ? 'Start my 14-day trial' : kind === 'demo' ? 'Book my demo' : 'Send message'}</button>
      <p className="text-center text-[12px] text-fog">Mock form: no data leaves your browser.</p>
    </form>
  )
}

export function Demo() {
  useMeta('Book a demo', 'See Trackier on your own campaigns in a 30-minute walkthrough.')
  return (
    <>
      <PageHero eyebrow="Book a demo" title={['30 minutes.', <span className="serif glow-text">Your campaigns.</span>]} lede="A partner-marketing specialist walks you through Trackier using your own use case. No slides."
        visual={<LeadForm kind="demo" />} />
      <section className="border-y border-edge py-10"><LogoMarquee /></section>
      <section className="py-24"><div className="wrap"><DashboardMock /></div></section>
    </>
  )
}

export function Trial() {
  useMeta('Free trial', 'Start a 14-day free trial of Trackier. No card needed.')
  return (
    <>
      <PageHero eyebrow="Free trial" title={['Live in', <span className="serif glow-text">ten minutes.</span>]} lede="Full platform for 14 days. No card, no sales call, cancel anytime."
        visual={<LeadForm kind="trial" />} />
      <section className="pb-28"><div className="wrap"><Badges /></div></section>
    </>
  )
}

export function Contact() {
  useMeta('Contact us', 'Talk to Trackier sales, support or partnerships.')
  return (
    <>
      <PageHero eyebrow="Contact" title={['Let’s', <span className="serif glow-text">talk.</span>]} lede="Sales, support or partnerships: we reply within one business day."
        visual={<LeadForm kind="contact" />} />
      <section className="pb-28">
        <div className="wrap grid gap-5 md:grid-cols-3">
          {[['Sales', 'sales@trackier.example'], ['Support', 'support@trackier.example'], ['Offices', 'Gurugram · Bengaluru · Dubai']].map(([k, v]) => (
            <div key={k} className="card p-8"><p className="eyebrow">{k}</p><p className="mt-4 text-lg">{v}</p></div>
          ))}
        </div>
      </section>
    </>
  )
}
