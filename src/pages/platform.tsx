import { Link, Navigate, useParams } from 'react-router-dom'
import { moduleMock } from '../components/mockups'
import { moduleBySlug, moduleContent } from '../content/site'
import { Art, CtaBlock, LinkTiles, LogoMarquee, PageHero, Reveal, Section, SectionHead, Stats, useMeta } from '../kit'

const Check = () => <span className="mt-1 grid h-5 w-5 flex-none place-items-center rounded-full bg-blue/20 text-[11px] text-cyan">✓</span>

export function PlatformIndex() {
  useMeta('Platform', 'Analytics, campaigns, fraud prevention, invoicing and automation in one partner marketing platform.')
  return (
    <>
      <PageHero eyebrow="Platform" title={['From first click', <span className="serif glow-text">to final payout.</span>]} lede="Five modules that share one data layer, so nothing gets lost between tools."
        actions={<><Link to="/request-demo" className="btn-blue">Book a demo</Link><Link to="/pricing" className="btn-ghost">See pricing</Link></>}
        visual={<Art name="network" className="aspect-square rounded-[2rem]" />} />
      <Section className="pt-0 lg:pt-0">
        <div className="space-y-6">
          {moduleContent.map((m, i) => (
            <Reveal key={m.slug}>
              <Link to={`/platform/${m.slug}`} className="card group grid overflow-hidden transition duration-500 hover:border-blue/50 lg:grid-cols-[0.8fr_1fr_1fr]">
                <Art name={m.art} className="h-64 lg:h-auto" />
                <div className="flex flex-col justify-center p-8 lg:p-10">
                  <p className="font-mono text-[12px] text-fog">0{i + 1}</p>
                  <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] lg:text-4xl">{m.name}</h2>
                  <p className="mt-3 text-fog">{m.lede}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm text-white/70 transition group-hover:gap-3 group-hover:text-cyan">Explore <span aria-hidden>→</span></span>
                </div>
                <div className="flex items-center p-6 lg:p-10">{moduleMock[m.slug]()}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBlock />
    </>
  )
}

export function ModulePage() {
  const { slug = '' } = useParams()
  const m = moduleBySlug[slug]
  useMeta(m?.name ?? 'Platform', m?.lede)
  if (!m) return <Navigate to="/platform" replace />
  const others = moduleContent.filter((x) => x.slug !== m.slug)
  return (
    <>
      <PageHero crumbs={[{ label: 'Platform', to: '/platform' }, { label: m.name }]} title={[m.title]} lede={m.lede}
        actions={<><Link to="/request-demo" className="btn-blue">Book a demo</Link><Link to="/free-trial" className="btn-ghost">Start free trial</Link></>}
        visual={
          <div className="relative">
            <Art name={m.art} className="aspect-[4/3] rounded-[2rem]" />
            <div className="relative -mt-28 ml-auto w-[88%] sm:-mt-36">{moduleMock[m.slug]()}</div>
          </div>
        } />
      <section className="py-10"><div className="wrap"><Stats items={m.stats} /></div></section>
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {m.blocks.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className="card h-full p-8 lg:p-12">
                <p className="font-mono text-[12px] text-cyan">0{i + 1}</p>
                <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] lg:text-4xl">{b.title}</h2>
                <p className="mt-4 text-lg text-fog">{b.text}</p>
                <ul className="mt-8 space-y-3">{b.points.map((p) => <li key={p} className="flex gap-3"><Check />{p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-edge bg-edge md:grid-cols-3">
          {m.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className="h-full">
              <div className="group h-full bg-night p-8 transition hover:bg-white/[0.03]">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-edge font-mono text-[12px] text-cyan transition group-hover:border-cyan group-hover:bg-cyan/10">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-xl font-medium tracking-tight">{f.title}</h3>
                <p className="mt-2 text-fog">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <section className="border-y border-edge py-10"><LogoMarquee slow /></section>
      <Section>
        <SectionHead title={['Works with the', <span className="serif text-cyan">rest of the platform.</span>]} />
        <LinkTiles cols={4} items={others.map((o) => ({ title: o.name, text: o.lede, to: `/platform/${o.slug}`, visual: <Art name={o.art} className="h-44" /> }))} />
      </Section>
      <CtaBlock />
    </>
  )
}
