/** Coded product UI (sample data). Dark glass windows that read as a real product, not a drawing. */
import type { ReactNode } from 'react'

export function Window({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0b1636]/85 text-white shadow-[0_40px_120px_-30px_rgb(31_92_255/0.55),0_0_0_1px_rgb(255_255_255/0.03)_inset] backdrop-blur-xl ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
        <span className="flex gap-1.5" aria-hidden><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /></span>
        <span className="ml-2 truncate font-mono text-[11px] text-fog">{title}</span>
      </div>
      <div className="p-4 text-[13px] sm:p-5">{children}</div>
    </div>
  )
}

const Pill = ({ tone, children }: { tone: 'ok' | 'bad' | 'warn' | 'mute'; children: ReactNode }) => (
  <span className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] ${{ ok: 'bg-credit/15 text-credit', bad: 'bg-danger/15 text-danger', warn: 'bg-[#ffb547]/15 text-[#ffb547]', mute: 'bg-white/10 text-fog' }[tone]}`}>{children}</span>
)

const spark = [30, 42, 38, 55, 49, 63, 58, 72, 66, 81, 77, 92, 88, 100]
function Area({ h = 90 }: { h?: number }) {
  const w = 300, pts = spark.map((v, i) => [(i / (spark.length - 1)) * w, h - (v / 100) * (h - 8)])
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }} aria-hidden preserveAspectRatio="none">
      <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3dd9ff" stopOpacity=".35" /><stop offset="1" stopColor="#1f5cff" stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${w},${h} L0,${h} Z`} fill="url(#ar)" />
      <path d={d} fill="none" stroke="#3dd9ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx={pts[pts.length - 1][0] - 2} cy={pts[pts.length - 1][1]} r="4" fill="#3dd9ff" />
    </svg>
  )
}

export function ReportMock() {
  return (
    <Window title="reports / revenue-by-partner · last 30d">
      <div className="flex items-end justify-between">
        <div><p className="text-fog">Approved revenue</p><p className="text-3xl font-medium tracking-tight">₹48,92,310</p></div>
        <Pill tone="ok">▲ 18.4%</Pill>
      </div>
      <div className="mt-4"><Area /></div>
      <table className="mt-3 w-full">
        <tbody className="divide-y divide-white/[0.06]">
          {[['Northline Coupons', '₹12,40,880', 92], ['TechReview India', '₹9,12,450', 68], ['Priya Creates', '₹6,05,120', 45]].map(([n, v, w]) => (
            <tr key={n as string}>
              <td className="py-2.5">{n}</td>
              <td className="w-24 py-2.5"><div className="h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-blue" style={{ width: `${w}%` }} /></div></td>
              <td className="py-2.5 text-right font-mono tabular-nums">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Window>
  )
}

export function FraudMock() {
  return (
    <Window title="traffic-quality / summer-sale-cps">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/[0.04] p-3"><p className="text-fog">Clicks checked</p><p className="text-2xl font-medium">84,210</p></div>
        <div className="rounded-xl bg-danger/10 p-3"><p className="text-fog">Blocked</p><p className="text-2xl font-medium text-danger">12.4%</p></div>
      </div>
      <ul className="mt-3 space-y-2">
        {([['Data-centre IP', 'bad', 'blocked'], ['Click spamming', 'bad', 'blocked'], ['Geo mismatch', 'warn', 'review'], ['Residential · Android', 'ok', 'allowed']] as const).map(([r, t, s]) => (
          <li key={r} className="flex items-center justify-between rounded-xl border border-white/[0.07] px-3 py-2.5"><span>{r}</span><Pill tone={t}>{s}</Pill></li>
        ))}
      </ul>
    </Window>
  )
}

export function PayoutMock() {
  return (
    <Window title="invoices / INV-2041 · northline-coupons">
      <table className="w-full">
        <tbody className="divide-y divide-white/[0.06]">
          {[['Approved sales', '1,284'], ['Commission · 8%', '₹99,120'], ['Top-tier bonus', '₹7,500'], ['Rejected · duplicates', '−₹2,160']].map(([k, v]) => (
            <tr key={k}><td className="py-2.5 text-fog">{k}</td><td className="py-2.5 text-right font-mono tabular-nums">{v}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-gradient-to-r from-blue to-[#2f7bff] px-4 py-3.5">
        <span>Payout due 15 Dec</span><span className="text-xl font-medium tabular-nums">₹1,04,460</span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[12px] text-credit"><span className="h-1.5 w-1.5 rounded-full bg-credit" />Calculated from tracked sales</p>
    </Window>
  )
}

export function CampaignMock() {
  return (
    <Window title="campaigns">
      <ul className="space-y-2">
        {([['Summer Sale CPS', 'ok', '8% of sale'], ['App install CPI', 'ok', '₹45 / install'], ['Card sign-up CPA', 'mute', '₹1,200 / approval'], ['Creator launch', 'ok', '₹150 / sale']] as const).map(([n, t, p]) => (
          <li key={n} className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] px-3 py-2.5">
            <span><span className="block">{n}</span><span className="text-fog">{p}</span></span>
            <Pill tone={t}>{t === 'ok' ? 'active' : 'paused'}</Pill>
          </li>
        ))}
      </ul>
      <div className="mt-3 truncate rounded-xl bg-blue/15 px-3 py-2.5 font-mono text-[11px] text-cyan">trk.trackier.io/c?pub=northline&amp;offer=summer-cps</div>
    </Window>
  )
}

export function AutomationMock() {
  return (
    <Window title="rules / protect-budget">
      <div className="space-y-2">
        <div className="rounded-xl border border-white/[0.07] p-3"><span className="font-mono text-cyan">WHEN</span> partner conv. rate &lt; <b>0.5%</b> for <b>3h</b></div>
        <div className="ml-4 h-4 w-px bg-white/20" />
        <div className="rounded-xl border border-white/[0.07] p-3"><span className="font-mono text-cyan">THEN</span> pause partner · alert #affiliates on Slack</div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2.5">
        <span className="text-fog">Triggered this week</span><span>14× · saved ₹2.3L</span>
      </div>
    </Window>
  )
}

export function JourneyMock({ events }: { events: { name: string; paid?: boolean }[] }) {
  return (
    <Window title="events / customer-journey">
      <ol className="relative space-y-2">
        {events.map((e, i) => (
          <li key={e.name} className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${e.paid ? 'border-credit/50 bg-credit/[0.08]' : 'border-white/[0.07]'}`}>
            <span className={`grid h-6 w-6 flex-none place-items-center rounded-full font-mono text-[11px] ${e.paid ? 'bg-credit text-night' : 'bg-white/10 text-fog'}`}>{i + 1}</span>
            <span>{e.name}</span>
            {e.paid && <span className="ml-auto font-mono text-[11px] text-credit">partner paid</span>}
          </li>
        ))}
      </ol>
    </Window>
  )
}

export { default as DashboardMock } from './Dashboard'

export const moduleMock: Record<string, () => ReactNode> = {
  'marketing-analytics': () => <ReportMock />,
  'campaign-management': () => <CampaignMock />,
  'fraud-prevention': () => <FraudMock />,
  'automated-invoicing': () => <PayoutMock />,
  'marketing-automation': () => <AutomationMock />,
}
