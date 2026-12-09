import { Link } from 'react-router-dom'
import { ApiPlayground } from '../components/Code'
import { Art, CtaBlock, PageHero, Reveal, Section, SectionHead, useMeta } from '../kit'

const endpoints = [
  ['GET', '/v2/reports/custom', 'Grouped performance report (publisher, campaign, country, sub-ID…)'],
  ['GET', '/v2/campaigns', 'List campaigns with payouts, caps and targeting'],
  ['POST', '/v2/campaigns', 'Create a campaign and its tracking link'],
  ['GET', '/v2/publishers', 'List partners and their approval status'],
  ['POST', '/v2/conversions', 'Record a conversion server-side'],
  ['PATCH', '/v2/conversions/{id}', 'Approve, reject or adjust a conversion (refunds)'],
  ['GET', '/v2/invoices', 'Partner invoices with line-level detail'],
  ['GET', '/v2/fraud/events', 'Blocked and flagged clicks with reasons'],
]
const params = [
  ['click_id', 'string', 'Required. The Trackier click ID you stored when the visitor landed.'],
  ['goal_value', 'string', 'Which goal converted, e.g. purchase, kyc_verified, install.'],
  ['sale_amount', 'number', 'Order value, used for % commissions.'],
  ['currency', 'string', 'ISO 4217 code. Converted automatically for reporting.'],
  ['txn_id', 'string', 'Your order ID. Duplicates are rejected automatically.'],
  ['sub1 … sub5', 'string', 'Optional custom values passed back to the partner.'],
]
const events = ['click.created', 'conversion.created', 'conversion.approved', 'conversion.rejected', 'fraud.blocked', 'invoice.generated', 'publisher.approved', 'cap.reached']
const methodTone: Record<string, string> = { GET: 'text-credit bg-credit/10', POST: 'text-cyan bg-cyan/10', PATCH: 'text-[#ffc27a] bg-[#ffc27a]/10' }

export default function Developers() {
  useMeta('Developers & API', 'Postbacks, REST API, webhooks and SDKs for integrating Trackier.')
  return (
    <>
      <PageHero eyebrow="Developers" title={['Integrate once.', <span className="serif glow-text">Track everything.</span>]}
        lede="Server-to-server postbacks, a JSON REST API and signed webhooks. Sample endpoints shown are illustrative for this mock."
        actions={<><a href="#reference" className="btn-blue">API reference</a><Link to="/free-trial" className="btn-ghost">Get an API key</Link></>}
        visual={<Art name="integrations" className="aspect-[4/3] rounded-[2rem]" />} />

      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-5 md:grid-cols-3">
          {[['1', 'Store the click ID', 'Read click_id from the landing URL and save it with the session or order.'], ['2', 'Fire a postback', 'When the order is confirmed, call the postback URL from your server.'], ['3', 'Listen for webhooks', 'Get signed JSON events when conversions are approved or flagged.']].map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.08}><div className="card h-full p-8"><span className="grid h-9 w-9 place-items-center rounded-full bg-blue font-mono text-sm">{n}</span><h3 className="mt-6 text-xl font-medium">{t}</h3><p className="mt-2 text-fog">{d}</p></div></Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHead title={['Copy, paste,', <span className="serif text-cyan">ship.</span>]} />
        <ApiPlayground />
      </Section>

      <Section id="reference" className="pt-0 lg:pt-0">
        <SectionHead title={['REST API', <span className="serif text-cyan">reference.</span>]} lede="Base URL https://api.trackier.io · Auth with the X-Api-Key header · JSON everywhere." />
        <div className="overflow-x-auto rounded-3xl border border-edge">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead className="bg-white/[0.03] font-mono text-[12px] uppercase tracking-[0.12em] text-fog"><tr><th className="px-6 py-4">Method</th><th className="px-6 py-4">Endpoint</th><th className="px-6 py-4">What it does</th></tr></thead>
            <tbody className="divide-y divide-edge">
              {endpoints.map(([m, e, d]) => (
                <tr key={m + e} className="transition hover:bg-white/[0.02]">
                  <td className="px-6 py-4"><span className={`rounded-md px-2 py-1 font-mono text-[12px] ${methodTone[m]}`}>{m}</span></td>
                  <td className="px-6 py-4 font-mono text-[13.5px]">{e}</td>
                  <td className="px-6 py-4 text-fog">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-medium tracking-tight">Postback parameters</h2>
            <dl className="mt-6 divide-y divide-edge border-y border-edge">
              {params.map(([k, t, d]) => (
                <div key={k} className="grid gap-2 py-4 sm:grid-cols-[160px_80px_1fr]">
                  <dt className="font-mono text-[13.5px] text-cyan">{k}</dt><span className="font-mono text-[12px] text-fog">{t}</span><dd className="text-fog">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-medium tracking-tight">Webhook events</h2>
            <div className="mt-6 flex flex-wrap gap-2">{events.map((e) => <span key={e} className="rounded-full border border-edge bg-white/[0.03] px-3 py-1.5 font-mono text-[12.5px]">{e}</span>)}</div>
            <p className="mt-6 text-fog">Every request is signed with HMAC-SHA256 in the <span className="font-mono text-white">X-Trackier-Signature</span> header. Failed deliveries retry with backoff for 24 hours.</p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center font-mono text-[12px]">
              {['Node', 'Python', 'PHP', 'Go', 'Java', 'Ruby'].map((l) => <span key={l} className="card py-3">{l}</span>)}
            </div>
          </div>
        </div>
      </Section>
      <CtaBlock title={['Get your', <span className="serif glow-text">API key.</span>]} text="Start a free trial and send your first postback in ten minutes." />
    </>
  )
}
