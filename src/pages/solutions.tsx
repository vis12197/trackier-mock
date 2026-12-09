import { Link, Navigate, useParams } from 'react-router-dom'
import { JourneyMock, moduleMock } from '../components/mockups'
import { industryBySlug, industryContent, moduleBySlug, testimonials } from '../content/site'
import { CtaBlock, Lines, LinkTiles, PageHero, Reveal, Section, SectionHead, useMeta } from '../kit'

export function SolutionsIndex() {
  useMeta('Solutions', 'Partner marketing set up for e-commerce, fintech, travel, SaaS, creators and ad networks.')
  return (
    <>
      <PageHero eyebrow="Solutions" title={['Same platform.', <span className="serif glow-text">Your industry’s rules.</span>]} lede="Pick your industry to see what we track and when partners get paid." />
      <Section className="pt-0 lg:pt-0">
        <LinkTiles cols={3} items={industryContent.map((i) => ({
          title: i.name, text: i.title, to: `/solutions/${i.slug}`, meta: i.stat.value,
          visual: <div className="bg-[radial-gradient(ellipse_at_top,rgb(31_92_255/0.25),transparent_70%)] p-6"><JourneyMock events={i.events.slice(0, 3)} /></div>,
        }))} />
      </Section>
      <CtaBlock />
    </>
  )
}

export function IndustryPage() {
  const { slug = '' } = useParams()
  const ind = industryBySlug[slug]
  useMeta(ind ? `${ind.name} partner marketing` : 'Solutions', ind?.lede)
  if (!ind) return <Navigate to="/solutions" replace />
  const quote = testimonials[industryContent.indexOf(ind) % testimonials.length]
  return (
    <>
      <PageHero crumbs={[{ label: 'Solutions', to: '/solutions' }, { label: ind.name }]} title={[ind.title]} lede={ind.lede}
        actions={<Link to="/request-demo" className="btn-blue">Talk to a specialist</Link>}
        visual={
          <div>
            <JourneyMock events={ind.events} />
            <p className="mt-6"><span className="text-5xl font-medium tracking-tight text-cyan">{ind.stat.value}</span><span className="mt-1 block text-fog">{ind.stat.label}</span></p>
          </div>
        } />
      <Section className="pt-0 lg:pt-0">
        <SectionHead title={[`Built for ${ind.name.toLowerCase()}`, <span className="serif text-cyan">problems.</span>]} />
        <div className="grid gap-5 md:grid-cols-3">
          {ind.pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card h-full p-8">
                <p className="font-mono text-[12px] text-cyan">0{i + 1}</p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 text-fog">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHead title={['The modules', <span className="serif text-cyan">you’ll use most.</span>]} />
        <div className="grid gap-6 lg:grid-cols-3">
          {ind.modules.map((s, i) => (
            <Reveal key={s} delay={i * 0.08}>
              <Link to={`/platform/${s}`} className="group block">
                <div className="transition duration-500 group-hover:-translate-y-1">{moduleMock[s]()}</div>
                <h3 className="mt-6 text-xl font-medium group-hover:text-cyan">{moduleBySlug[s].name} →</h3>
                <p className="mt-1 text-fog">{moduleBySlug[s].lede}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <section className="border-y border-edge py-24 lg:py-32">
        <figure className="wrap max-w-5xl text-center">
          <Lines as="p" className="text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-5xl" lines={[<><span className="serif text-cyan">“</span>{quote.quote}<span className="serif text-cyan">”</span></>]} />
          <figcaption className="mt-8 text-fog">{quote.name} · {quote.role}, {quote.company}</figcaption>
        </figure>
      </section>
      <CtaBlock />
    </>
  )
}
