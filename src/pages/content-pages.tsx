import { Link, Navigate, useParams } from 'react-router-dom'
import { caseBySlug, cases, glossary, jobs, kb, news, postBySlug, posts } from '../content/resources'
import { Art, Badges, CtaBlock, LinkTiles, LogoMarquee, PageHero, Prose, Reveal, Section, SectionHead, Stats, useMeta } from '../kit'

/* ---------- Company ---------- */

export function WhoWeAre() {
  useMeta('Who we are', 'The team behind Trackier, the partner marketing platform.')
  return (
    <>
      <PageHero eyebrow="Who we are" title={['Built by people who', <span className="serif glow-text">ran partner programmes.</span>]} lede="We started Trackier after years of reconciling affiliate spreadsheets at 2 a.m. Today 1,500+ brands and networks run on it."
        visual={<Art name="network" className="aspect-square rounded-[2rem]" />} />
      <section className="py-10"><div className="wrap"><Stats items={[{ value: '2016', label: 'Founded' }, { value: '1,500+', label: 'Customers' }, { value: '45+', label: 'Countries' }, { value: '200+', label: 'Team members' }]} /></div></section>
      <Section>
        <SectionHead title={['What we', <span className="serif text-cyan">believe.</span>]} />
        <div className="grid gap-5 md:grid-cols-3">
          {[['Measure honestly', 'Every number should trace back to a real click and a real sale.'], ['Pay fairly', 'Partners who create value deserve to be paid for it, on time.'], ['Stay close to customers', 'Every customer gets a human who knows their account.']].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}><div className="card h-full p-8"><p className="font-mono text-[12px] text-cyan">0{i + 1}</p><h3 className="mt-4 text-2xl font-medium tracking-tight">{t}</h3><p className="mt-3 text-fog">{d}</p></div></Reveal>
          ))}
        </div>
      </Section>
      <section className="border-y border-edge py-10"><LogoMarquee /></section>
      <Section><Badges /></Section>
      <CtaBlock title={['Come build', <span className="serif glow-text">with us.</span>]} text="We’re hiring across engineering, product and customer success." />
    </>
  )
}

export function Careers() {
  useMeta('Careers', 'Open roles at Trackier.')
  return (
    <>
      <PageHero eyebrow="Careers" title={['Do the best work', <span className="serif glow-text">of your career.</span>]} lede="Small teams, real ownership and customers who notice what you ship." />
      <Section className="pt-0 lg:pt-0">
        <ul className="border-t border-edge">
          {jobs.map((j) => (
            <li key={j.title} className="border-b border-edge">
              <Link to="/contact-us" className="group flex flex-col gap-2 py-7 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-2xl font-medium tracking-tight transition group-hover:translate-x-2 group-hover:text-cyan">{j.title}</span>
                <span className="flex items-center gap-6 font-mono text-[12px] uppercase tracking-[0.12em] text-fog"><span>{j.team}</span><span>{j.place}</span><span className="text-cyan" aria-hidden>→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-5 md:grid-cols-4">
          {['Hybrid working', 'Health cover for family', 'Learning budget', 'ESOPs'].map((b) => <div key={b} className="card p-7 text-lg">{b}</div>)}
        </div>
      </Section>
    </>
  )
}

export function Newsroom() {
  useMeta('Newsroom', 'Trackier news and announcements.')
  return (
    <>
      <PageHero eyebrow="Newsroom" title={['News &', <span className="serif glow-text">announcements.</span>]} />
      <Section className="pt-0 lg:pt-0">
        <ul className="border-t border-edge">
          {news.map((n) => (
            <li key={n.title} className="grid gap-3 border-b border-edge py-8 sm:grid-cols-[160px_1fr]">
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-cyan">{n.date}</span>
              <span className="text-2xl font-medium tracking-tight">{n.title}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-fog">Announcements are illustrative for this mock.</p>
      </Section>
    </>
  )
}

export function Security() {
  useMeta('Security & compliance', 'How Trackier protects your data.')
  return (
    <>
      <PageHero eyebrow="Trust" title={['Your data,', <span className="serif glow-text">locked down.</span>]} lede="Independent audits, encryption everywhere and privacy built in."
        visual={<Art name="security" className="aspect-square rounded-[2rem]" />} />
      <Section className="pt-0 lg:pt-0">
        <div className="mb-16"><Badges which="compliance" /></div>
        <div className="grid gap-5 md:grid-cols-3">
          {[['Encryption', 'TLS 1.3 in transit and AES-256 at rest.'], ['Access control', 'SSO, role-based permissions and audit logs.'], ['Privacy', 'GDPR-ready data processing, no personal data needed for tracking.'], ['Uptime', '99.99% SLA on Enterprise, multi-region failover.'], ['Testing', 'Annual third-party penetration tests.'], ['Backups', 'Encrypted daily backups with point-in-time recovery.']].map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06}><div className="card h-full p-8"><h3 className="text-xl font-medium">{t}</h3><p className="mt-2 text-fog">{d}</p></div></Reveal>
          ))}
        </div>
      </Section>
      <CtaBlock />
    </>
  )
}

/* ---------- Resources ---------- */

export function Blogs() {
  useMeta('Blog', 'Guides and ideas for partner marketers.')
  const [lead, ...rest] = posts
  return (
    <>
      <PageHero eyebrow="Blog" title={['Ideas for', <span className="serif glow-text">partner marketers.</span>]} />
      <Section className="pt-0 lg:pt-0">
        <Reveal>
          <Link to={`/blogs/${lead.slug}`} className="card group mb-6 grid overflow-hidden transition hover:border-blue/50 lg:grid-cols-2">
            <Art name={lead.art} className="h-72 lg:h-auto" />
            <div className="p-8 lg:p-12">
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-cyan">{lead.tag} · {lead.read}</p>
              <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] lg:text-5xl">{lead.title}</h2>
              <p className="mt-4 text-lg text-fog">{lead.excerpt}</p>
              <span className="mt-8 inline-flex gap-2 text-white/70 group-hover:text-cyan">Read the guide →</span>
            </div>
          </Link>
        </Reveal>
        <LinkTiles cols={3} items={rest.map((p) => ({ title: p.title, text: p.excerpt, to: `/blogs/${p.slug}`, meta: `${p.tag} · ${p.read}`, visual: <Art name={p.art} className="h-48" /> }))} />
      </Section>
    </>
  )
}

export function BlogPost() {
  const { slug = '' } = useParams()
  const p = postBySlug[slug]
  useMeta(p?.title ?? 'Blog', p?.excerpt)
  if (!p) return <Navigate to="/blogs" replace />
  return (
    <>
      <PageHero crumbs={[{ label: 'Blog', to: '/blogs' }, { label: p.tag }]} title={[p.title]} lede={`${p.date} · ${p.read} read`} />
      <Section className="pt-0 lg:pt-0">
        <Art name={p.art} className="mb-16 aspect-[21/9] rounded-[2rem]" />
        <Prose>{p.body.map((b, i) => <div key={i}>{b.h && <h2>{b.h}</h2>}<p className={i === 0 ? 'text-xl text-white' : ''}>{b.p}</p></div>)}</Prose>
      </Section>
      <CtaBlock />
    </>
  )
}

export function CaseStudies() {
  useMeta('Case studies', 'How brands, agencies and networks grow with Trackier.')
  return (
    <>
      <PageHero eyebrow="Case studies" title={['Results,', <span className="serif glow-text">not promises.</span>]} />
      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link to={`/case-studies/${c.slug}`} className="card group flex h-full flex-col p-8 transition hover:border-blue/50">
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-fog">{c.industry}</p>
                <p className="mt-10 text-7xl font-medium tracking-[-0.05em] text-cyan">{c.metric}</p>
                <p className="text-fog">{c.metricLabel}</p>
                <h2 className="mt-10 flex-1 text-2xl font-medium tracking-tight">{c.headline}</h2>
                <p className="mt-6 flex items-center justify-between border-t border-edge pt-5"><span>{c.company}</span><span className="text-cyan transition group-hover:translate-x-1">→</span></p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBlock />
    </>
  )
}

export function CaseStudy() {
  const { slug = '' } = useParams()
  const c = caseBySlug[slug]
  useMeta(c ? `${c.company} case study` : 'Case studies', c?.headline)
  if (!c) return <Navigate to="/case-studies" replace />
  return (
    <>
      <PageHero crumbs={[{ label: 'Case studies', to: '/case-studies' }, { label: c.company }]} title={[c.headline]}
        visual={<div className="card p-10 text-center"><p className="text-8xl font-medium tracking-[-0.06em] text-cyan">{c.metric}</p><p className="mt-2 text-lg text-fog">{c.metricLabel}</p></div>} />
      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="card p-8"><p className="eyebrow">Challenge</p><p className="mt-4 text-lg">{c.challenge}</p></div>
          <div className="card p-8"><p className="eyebrow">Solution</p><p className="mt-4 text-lg">{c.solution}</p></div>
          <div className="card p-8"><p className="eyebrow">Results</p><ul className="mt-4 space-y-3">{c.results.map((r) => <li key={r} className="flex gap-3"><span className="text-credit">✓</span>{r}</li>)}</ul></div>
        </div>
        <p className="mt-6 text-[13px] text-fog">Summarised from public customer testimonials; details are illustrative.</p>
      </Section>
      <CtaBlock />
    </>
  )
}

export function Glossary() {
  useMeta('Glossary', 'Partner marketing terms, explained simply.')
  return (
    <>
      <PageHero eyebrow="Glossary" title={['Partner marketing,', <span className="serif glow-text">in plain words.</span>]} />
      <Section className="pt-0 lg:pt-0">
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-edge bg-edge md:grid-cols-2">
          {glossary.map((g) => (
            <div key={g.term} className="bg-night p-8">
              <dt className="text-xl font-medium">{g.term}</dt>
              <dd className="mt-2 text-fog">{g.def}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}

export function KnowledgeBase() {
  useMeta('Knowledge base', 'Guides for setting up and running Trackier.')
  return (
    <>
      <PageHero eyebrow="Knowledge base" title={['How can we', <span className="serif glow-text">help?</span>]}
        actions={<label className="w-full max-w-xl"><span className="sr-only">Search articles</span><input placeholder="Search 100+ articles…" className="w-full rounded-full border border-edge bg-white/[0.05] px-6 py-4 outline-none focus:border-cyan" /></label>} />
      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {kb.map((k, i) => (
            <Reveal key={k.title} delay={(i % 3) * 0.06}>
              <div className="card h-full p-8">
                <div className="flex items-baseline justify-between"><h2 className="text-xl font-medium">{k.title}</h2><span className="font-mono text-[12px] text-fog">{k.count} articles</span></div>
                <ul className="mt-5 space-y-2.5 text-fog">{k.items.map((it) => <li key={it} className="flex items-center gap-2 hover:text-white"><span className="text-cyan">›</span>{it}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}

/* ---------- Legal ---------- */

function Legal({ title, sections }: { title: string; sections: [string, string][] }) {
  useMeta(title)
  return (
    <>
      <PageHero eyebrow="Legal" title={[title]} lede="Last updated 1 December 2026. This is placeholder text for a mock website, not a real legal document." />
      <Section className="pt-0 lg:pt-0"><Prose>{sections.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}</Prose></Section>
    </>
  )
}
export const Privacy = () => <Legal title="Privacy policy" sections={[
  ['What we collect', 'Account details you give us, and tracking data (click IDs, timestamps, device type) needed to attribute conversions.'],
  ['How we use it', 'To provide the service, prevent fraud, support you and improve the product. We do not sell personal data.'],
  ['Your rights', 'You can access, correct or delete your data at any time by contacting privacy@trackier.example.'],
]} />
export const Terms = () => <Legal title="Terms of service" sections={[
  ['Using Trackier', 'You may use the service for lawful partner marketing activities in line with these terms.'],
  ['Billing', 'Plans are billed in advance, monthly or yearly. You can cancel at any time.'],
  ['Liability', 'The service is provided as is, with uptime commitments described in your plan.'],
]} />
