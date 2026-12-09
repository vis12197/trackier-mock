/**
 * Interactive API playground (mock). Change the inputs and the code rewrites itself;
 * hit Run to "send" the request and stream back a JSON response. Endpoints are illustrative.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { Play, RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

type Lang = 'bash' | 'json' | 'js' | 'http'
const C = { key: 'text-[#7cc4ff]', str: 'text-[#9ef0c4]', num: 'text-[#ffc27a]', kw: 'text-[#c79bff]', com: 'text-[#5d6b8f] italic', punc: 'text-[#6f7da3]', flag: 'text-[#ff9ec7]', url: 'text-cyan' }

/** Tiny tokenizer for JSON, curl, JS and raw HTTP. Builds React nodes (no innerHTML). */
function highlight(code: string, lang: Lang): ReactNode[] {
  const rules: [RegExp, string][] = lang === 'json'
    ? [[/"(?:[^"\\]|\\.)*"(?=\s*:)/y, C.key], [/"(?:[^"\\]|\\.)*"/y, C.str], [/-?\d+(?:\.\d+)?/y, C.num], [/\b(?:true|false|null)\b/y, C.kw], [/[{}[\],:]/y, C.punc]]
    : [[/(?:#|\/\/)[^\n]*/y, C.com], [/https?:\/\/[^\s'"\\]+/y, C.url], [/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`/y, C.str],
       [/\b(?:curl|const|await|async|return|import|from|export|function|if|POST|GET|HTTP\/1\.1)\b/y, C.kw], [/\s-{1,2}[A-Za-z][\w-]*/y, C.flag], [/\b\d+(?:\.\d+)?\b/y, C.num]]
  const out: ReactNode[] = []
  let i = 0, buf = ''
  while (i < code.length) {
    let hit = false
    for (const [re, cls] of rules) {
      re.lastIndex = i
      const m = re.exec(code)
      if (m && m[0].length) {
        if (buf) { out.push(buf); buf = '' }
        out.push(<span key={i} className={cls}>{m[0]}</span>)
        i += m[0].length; hit = true; break
      }
    }
    if (!hit) buf += code[i++]
  }
  if (buf) out.push(buf)
  return out
}

function CodeLines({ code, lang, start = 1, reveal }: { code: string; lang: Lang; start?: number; reveal?: number }) {
  const lines = code.split('\n')
  return (
    <code className="block w-max min-w-full">
      {lines.slice(0, reveal ?? lines.length).map((line, n) => (
        <span key={n} className="flex">
          <span className="w-8 flex-none select-none pr-4 text-right text-white/20">{n + start}</span>
          <span className="whitespace-pre">{line ? highlight(line, lang) : ' '}</span>
        </span>
      ))}
    </code>
  )
}

/* ---------- playground state → code + responses ---------- */
type Tab = 'postback' | 'report' | 'webhook' | 'sdk'
type Goal = 'purchase' | 'kyc_verified' | 'install'
type Cur = 'INR' | 'USD' | 'AED'
type Group = 'publisher' | 'campaign' | 'country'
const tabs: { id: Tab; label: string; file: string; lang: Lang }[] = [
  { id: 'postback', label: 'Postback · S2S', file: 'advertiser server → trackier', lang: 'http' },
  { id: 'report', label: 'Reporting API', file: 'terminal', lang: 'bash' },
  { id: 'webhook', label: 'Webhook', file: 'POST → your-app.com/hooks/trackier', lang: 'json' },
  { id: 'sdk', label: 'Node SDK', file: 'server/track.js', lang: 'js' },
]
const sym: Record<Cur, string> = { INR: '₹', USD: '$', AED: 'AED ' }
const fx: Record<Cur, number> = { INR: 1, USD: 1 / 84, AED: 1 / 22.9 }
const payoutFor = (goal: Goal, amount: number, cur: Cur) => goal === 'purchase' ? +(amount * 0.08).toFixed(2) : goal === 'kyc_verified' ? +(1200 * fx[cur]).toFixed(2) : +(45 * fx[cur]).toFixed(2)
const j = (o: unknown) => JSON.stringify(o, null, 2)

const reportRows: Record<Group, [string, number, number, number][]> = {
  publisher: [['Northline Coupons', 412880, 9841, 1240880], ['TechReview India', 301240, 7710, 912450], ['Priya Creates', 98410, 3120, 605120]],
  campaign: [['Summer Sale CPS', 520310, 12904, 1610220], ['App install CPI', 288100, 6402, 288090], ['Card sign-up CPA', 41200, 912, 1094400]],
  country: [['India', 690120, 16840, 2410300], ['UAE', 88410, 2210, 512800], ['Indonesia', 61200, 1408, 140900]],
}

function useOptions() {
  const [amount, setAmount] = useState(2340)
  const [cur, setCur] = useState<Cur>('INR')
  const [goal, setGoal] = useState<Goal>('purchase')
  const [group, setGroup] = useState<Group>('publisher')
  const [days, setDays] = useState<7 | 30>(30)
  const [order, setOrder] = useState(88412)
  return { amount, setAmount, cur, setCur, goal, setGoal, group, setGroup, days, setDays, order, setOrder }
}
type Opts = ReturnType<typeof useOptions>

function buildCode(tab: Tab, o: Opts) {
  const txn = `ORD-${o.order}`
  if (tab === 'postback') return `# Fire from your server when the order is confirmed
GET https://acme.trackier.io/acquisition
  ?click_id=6571c0f2e4b0a
  &goal_value=${o.goal}
  &sale_amount=${o.amount.toFixed(2)}
  &currency=${o.cur}
  &txn_id=${txn} HTTP/1.1`
  if (tab === 'report') return `# ${o.group === 'publisher' ? 'Revenue by partner' : o.group === 'campaign' ? 'Revenue by campaign' : 'Revenue by country'}, last ${o.days} days
curl -X GET "https://api.trackier.io/v2/reports/custom?group=${o.group}&days=${o.days}" \\
  -H "X-Api-Key: $TRACKIER_API_KEY" \\
  -H "Accept: application/json"`
  if (tab === 'webhook') return j({
    event: 'conversion.approved', created_at: '2026-12-09T08:41:12Z',
    data: { conversion_id: 'cv_9f3a21', txn_id: txn, goal: o.goal, sale_amount: o.amount, payout: payoutFor(o.goal, o.amount, o.cur), currency: o.cur,
      publisher: { id: 1042, name: 'Northline Coupons' }, attribution: { model: 'last_click', window_days: 30 } },
    signature: 'sha256=4c1e…b9a2',
  })
  return `import { Trackier } from '@trackier/node' // illustrative SDK

const trk = new Trackier({ apiKey: process.env.TRACKIER_API_KEY })

export async function onOrderPaid(order) {
  const res = await trk.conversions.create({
    clickId: order.clickId,
    goal: '${o.goal}',
    saleAmount: ${o.amount},
    currency: '${o.cur}',
    txnId: '${txn}',
  })
  return res.status
}`
}

type Result = { status: number; text: string; ms: number; body: string; note?: string }
function respond(tab: Tab, o: Opts, seen: Set<string>): Result {
  const ms = 80 + Math.round(Math.random() * 140)
  const txn = `ORD-${o.order}`
  if (tab === 'report') {
    const k = o.days / 30
    return { status: 200, text: 'OK', ms, body: j({ success: true, group: o.group, days: o.days, currency: 'INR',
      rows: reportRows[o.group].map(([name, cl, cv, rev]) => ({ [o.group]: name, clicks: Math.round(cl * k), conversions: Math.round(cv * k), conversion_rate: +((cv / cl) * 100).toFixed(2), revenue: Math.round(rev * k) })) }) }
  }
  if (tab === 'webhook') return { status: 200, text: 'OK', ms, body: j({ received: true, verified_signature: true }), note: 'Delivered to https://your-app.com/hooks/trackier · HMAC-SHA256 verified' }
  if (o.goal === 'purchase' && o.amount <= 0) return { status: 422, text: 'Unprocessable Entity', ms, body: j({ success: false, error: 'sale_amount must be greater than 0' }) }
  if (seen.has(txn)) return { status: 409, text: 'Conflict', ms, body: j({ success: false, error: 'duplicate_txn_id', message: `${txn} was already recorded. No double payout.` }), note: 'Duplicate protection: change the amount to create a new order.' }
  const flagged = o.amount * (1 / fx[o.cur]) > 15000
  const body = { success: true, conversion_id: `cv_${(o.order * 7919).toString(36).slice(-6)}`, txn_id: txn, status: flagged ? 'pending_review' : 'approved',
    payout: payoutFor(o.goal, o.amount, o.cur), currency: o.cur, fraud: { score: flagged ? 0.71 : 0.04, verdict: flagged ? 'review' : 'allowed' } }
  return { status: 200, text: 'OK', ms, body: tab === 'sdk' ? `// onOrderPaid() returned '${body.status}'\n${j(body)}` : j(body),
    note: flagged ? 'High-value order: held for fraud review before payout.' : undefined }
}

/* ---------- small UI bits ---------- */
function Seg<T extends string | number>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fog/70">{label}</span>
      <div className="flex rounded-lg bg-white/[0.05] p-0.5" role="group" aria-label={label}>
        {options.map((x) => (
          <button key={String(x.v)} onClick={() => onChange(x.v)} aria-pressed={value === x.v}
            className={`rounded-md px-2 py-1 font-mono text-[11px] transition ${value === x.v ? 'bg-white/15 text-white' : 'text-fog hover:text-white'}`}>{x.l}</button>
        ))}
      </div>
    </div>
  )
}

export function ApiPlayground({ className = '' }: { className?: string }) {
  const o = useOptions()
  const [tab, setTab] = useState<Tab>('postback')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [res, setRes] = useState<Result | null>(null)
  const [shown, setShown] = useState(0)
  const [copied, setCopied] = useState(false)
  const seen = useRef(new Set<string>())
  const t = tabs.find((x) => x.id === tab)!
  const code = useMemo(() => buildCode(tab, o), [tab, o])

  // any input change = a new order id (so duplicate protection only triggers on true re-sends)
  const change = <V,>(fn: (v: V) => void) => (v: V) => { fn(v); o.setOrder((n) => n + 1) }
  useEffect(() => { setState('idle'); setRes(null) }, [tab])

  const run = () => {
    setState('loading'); setShown(0)
    const r = respond(tab, o, seen.current)
    window.setTimeout(() => {
      setRes(r); setState('done')
      if (r.status === 200 && (tab === 'postback' || tab === 'sdk')) seen.current.add(`ORD-${o.order}`)
    }, 450 + r.ms)
  }
  // stream response lines in
  useEffect(() => {
    if (state !== 'done' || !res) return
    const total = res.body.split('\n').length
    if (shown >= total) return
    const id = window.setTimeout(() => setShown((s) => s + 1), 22)
    return () => window.clearTimeout(id)
  }, [state, res, shown])

  const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* blocked */ } }
  const ok = res && res.status < 300

  return (
    <div className={`min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#060d26]/95 shadow-[0_40px_120px_-30px_rgb(31_92_255/0.55)] ${className}`}>
      {/* tabs */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pr-3">
        <div className="flex overflow-x-auto" role="tablist" aria-label="API examples">
          {tabs.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === tab} onClick={() => setTab(x.id)}
              className={`relative whitespace-nowrap px-4 py-3.5 font-mono text-[12px] transition ${x.id === tab ? 'text-white' : 'text-fog hover:text-white'}`}>
              {x.label}
              {x.id === tab && <motion.span layoutId="pg-tab" className="absolute inset-x-3 bottom-0 h-px bg-cyan shadow-[0_0_10px_#3dd9ff]" />}
            </button>
          ))}
        </div>
        <button onClick={copy} className="flex-none rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-fog transition hover:border-cyan hover:text-cyan">{copied ? 'copied ✓' : 'copy'}</button>
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-white/[0.05] bg-white/[0.02] px-4 py-3">
        {tab === 'report' ? (
          <>
            <Seg label="group" value={o.group} onChange={o.setGroup} options={[{ v: 'publisher', l: 'partner' }, { v: 'campaign', l: 'campaign' }, { v: 'country', l: 'country' }]} />
            <Seg label="range" value={o.days} onChange={o.setDays} options={[{ v: 7, l: '7d' }, { v: 30, l: '30d' }]} />
          </>
        ) : (
          <>
            <label className="flex items-center gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fog/70">amount</span>
              <span className="flex items-center rounded-lg bg-white/[0.05] pl-2 font-mono text-[12px]">
                <span className="text-fog">{sym[o.cur]}</span>
                <input type="number" value={o.amount} min={0} step={10} onChange={(e) => change(o.setAmount)(Math.max(0, Number(e.target.value)))}
                  className="w-20 bg-transparent px-1.5 py-1 text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" aria-label="Sale amount" />
              </span>
              <input type="range" min={0} max={20000} step={10} value={o.amount} onChange={(e) => change(o.setAmount)(Number(e.target.value))} className="hidden w-24 accent-[#3dd9ff] sm:block" aria-label="Sale amount slider" />
            </label>
            <Seg label="currency" value={o.cur} onChange={change(o.setCur)} options={[{ v: 'INR', l: 'INR' }, { v: 'USD', l: 'USD' }, { v: 'AED', l: 'AED' }]} />
            <Seg label="goal" value={o.goal} onChange={change(o.setGoal)} options={[{ v: 'purchase', l: 'sale' }, { v: 'kyc_verified', l: 'kyc' }, { v: 'install', l: 'install' }]} />
          </>
        )}
      </div>

      <div className="flex items-center justify-between border-b border-white/[0.05] px-4 py-2 font-mono text-[11px] text-fog">
        <span>{t.file}</span><span className="uppercase">{t.lang}</span>
      </div>

      {/* code */}
      <pre className="h-[250px] overflow-auto p-5 font-mono text-[12.5px] leading-[1.75] text-[#d6defa]">
        <motion.div key={code} initial={{ opacity: 0.55 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}><CodeLines code={code} lang={t.lang} /></motion.div>
      </pre>

      {/* run bar */}
      <div className="flex items-center justify-between gap-3 border-y border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
        <span className="truncate font-mono text-[11px] text-fog">
          {tab === 'webhook' ? 'Send a signed test event to your endpoint' : tab === 'report' ? 'GET /v2/reports/custom' : tab === 'sdk' ? 'node server/track.js' : 'GET /acquisition'}
        </span>
        <div className="flex flex-none items-center gap-2">
          {res && <button onClick={() => { setRes(null); setState('idle') }} className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-fog hover:text-white" aria-label="Clear response"><RotateCcw size={13} /></button>}
          <button onClick={run} disabled={state === 'loading'}
            className="inline-flex items-center gap-2 rounded-full bg-blue px-4 py-1.5 font-mono text-[12px] text-white shadow-[0_0_20px_-4px_#1f5cff] transition hover:bg-[#3a70ff] disabled:opacity-60">
            <Play size={12} fill="currentColor" />{tab === 'webhook' ? 'Send test' : 'Run'}
          </button>
        </div>
      </div>

      {/* console */}
      <div className="h-[230px] overflow-auto bg-[#040919] p-4 font-mono text-[12px] leading-[1.7]" aria-live="polite">
        {state === 'idle' && <p className="text-fog/70">// Change the inputs above, then press <span className="text-cyan">Run</span> to see the JSON response.</p>}
        {state === 'loading' && (
          <p className="flex items-center gap-2 text-fog"><span className="h-3 w-3 animate-spin rounded-full border-2 border-cyan/30 border-t-cyan" />sending request…</p>
        )}
        <AnimatePresence>
          {state === 'done' && res && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="mb-2 flex flex-wrap items-center gap-2">
                <span className={`rounded px-1.5 py-0.5 ${ok ? 'bg-credit/15 text-credit' : 'bg-danger/15 text-danger'}`}>{res.status} {res.text}</span>
                <span className="text-fog">{res.ms} ms · application/json</span>
              </p>
              {res.note && <p className={`mb-2 ${ok ? 'text-[#ffc27a]' : 'text-danger/90'}`}>› {res.note}</p>}
              <CodeLines code={res.body} lang={res.body.startsWith('//') ? 'js' : 'json'} reveal={shown} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
