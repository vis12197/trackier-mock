/** "Now inside your AI assistant": a mock chat where Trackier MCP answers campaign questions from (sample) live data. */
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowUp, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Row = { label: string; value: string; pct: number; tone?: 'danger' | 'credit' }
type QA = { q: string; tool: string; a: string; rows: Row[] }

const qa: QA[] = [
  {
    q: 'Which partner drove the most revenue last week?',
    tool: 'reports.custom · group=publisher · days=7',
    a: 'Northline Coupons led with ₹38.2L, 34% of revenue and up 12% on the week before. TechReview India was second.',
    rows: [
      { label: 'Northline Coupons', value: '₹38.2L', pct: 100 },
      { label: 'TechReview India', value: '₹27.9L', pct: 73 },
      { label: 'Priya Creates', value: '₹19.1L', pct: 50 },
    ],
  },
  {
    q: 'How much fraud did we block this month?',
    tool: 'fraud.summary · period=month',
    a: '2.28M clicks (12.4%) were blocked before payout, which saved about ₹14.6L. Most came from data-centre IPs.',
    rows: [
      { label: 'Data-centre IPs', value: '61%', pct: 100, tone: 'danger' },
      { label: 'Click spamming', value: '24%', pct: 39, tone: 'danger' },
      { label: 'Geo mismatch', value: '15%', pct: 25, tone: 'danger' },
    ],
  },
  {
    q: 'Which payouts are due on Friday?',
    tool: 'invoices.list · due=2026-12-11',
    a: '6 partner invoices worth ₹41.7L are due Friday. Two still need your approval.',
    rows: [
      { label: 'Ready to pay (4)', value: '₹36.2L', pct: 100, tone: 'credit' },
      { label: 'Mobupps, awaiting approval', value: '₹3.1L', pct: 9 },
      { label: 'Priya Creates, awaiting approval', value: '₹2.4L', pct: 7 },
    ],
  },
]

const assistants = ['Claude', 'ChatGPT', 'Gemini']

export default function AiAssistant() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  const [ai, setAi] = useState(0)
  const [cur, setCur] = useState<number | null>(null)
  const [stage, setStage] = useState<'idle' | 'typing' | 'thinking' | 'answer'>('idle')
  const [typed, setTyped] = useState('')
  const [words, setWords] = useState(0)

  const ask = (i: number) => { setCur(i); setTyped(''); setWords(0); setStage('typing') }
  useEffect(() => { if (inView && cur === null) { const t = setTimeout(() => ask(0), 600); return () => clearTimeout(t) } }, [inView, cur])

  useEffect(() => {
    if (cur === null) return
    const item = qa[cur]
    if (stage === 'typing') {
      if (typed.length < item.q.length) { const t = setTimeout(() => setTyped(item.q.slice(0, typed.length + 2)), 18); return () => clearTimeout(t) }
      const t = setTimeout(() => setStage('thinking'), 250); return () => clearTimeout(t)
    }
    if (stage === 'thinking') { const t = setTimeout(() => setStage('answer'), 1100); return () => clearTimeout(t) }
    if (stage === 'answer') {
      const total = item.a.split(' ').length
      if (words < total) { const t = setTimeout(() => setWords((w) => w + 1), 35); return () => clearTimeout(t) }
    }
  }, [cur, stage, typed, words])

  const item = cur === null ? null : qa[cur]
  const done = item && stage === 'answer' && words >= item.a.split(' ').length

  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[60%] w-1/2 bg-[radial-gradient(ellipse_at_center,rgb(61_217_255/0.12),transparent_65%)]" />
      <div ref={ref} className="wrap relative grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <div>
          <p className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#3dd9ff]" />New · Trackier MCP</p>
          <h2 className="h2 mt-5">Now inside your <span className="serif glow-text">AI assistant.</span></h2>
          <p className="lede mt-6">Connect Claude, ChatGPT or Gemini to your Trackier panel. Ask about clicks, conversions or payouts in plain words and get answers from your live data in seconds.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {assistants.map((a, i) => (
              <button key={a} onClick={() => setAi(i)} aria-pressed={ai === i}
                className={`rounded-full border px-4 py-2 font-mono text-[12px] transition ${ai === i ? 'border-cyan bg-cyan/10 text-cyan' : 'border-edge text-fog hover:text-white'}`}>{a}</button>
            ))}
          </div>
          <ul className="mt-10 space-y-3 text-fog">
            {['Read-only by default: the assistant can’t change campaigns', 'Uses your existing API key and user permissions', 'Works with any MCP-compatible assistant'].map((x) => (
              <li key={x} className="flex gap-3"><span className="text-cyan">✓</span>{x}</li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#071030]/90 shadow-[0_50px_140px_-40px_rgb(31_92_255/0.55)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
            <span className="flex items-center gap-2 text-[13px]"><Sparkles size={14} className="text-cyan" />{assistants[ai]}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-credit/10 px-2.5 py-1 font-mono text-[10.5px] text-credit"><span className="h-1.5 w-1.5 rounded-full bg-credit" />trackier-mcp connected</span>
          </div>

          <div className="h-[430px] space-y-4 overflow-hidden p-5 sm:h-[380px]" aria-live="polite">
            {item && (
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-blue px-4 py-2.5 text-[14px]">{stage === 'typing' ? typed : item.q}{stage === 'typing' && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-white" />}</p>
              </div>
            )}
            {item && stage !== 'typing' && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                <p className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-fog">
                  {stage === 'thinking' ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-cyan/30 border-t-cyan" /> : <span className="text-credit">✓</span>}
                  trackier · {item.tool}
                </p>
                {stage === 'answer' && (
                  <>
                    <p className="text-[15px] leading-relaxed text-white/90">{item.a.split(' ').slice(0, words).join(' ')}</p>
                    <AnimatePresence>
                      {done && (
                        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                          {item.rows.map((r, i) => (
                            <div key={r.label}>
                              <div className="flex justify-between text-[13px]"><span className="text-fog">{r.label}</span><span className="font-mono">{r.value}</span></div>
                              <div className="mt-1 h-1 rounded-full bg-white/10">
                                <motion.div className={`h-full rounded-full ${r.tone === 'danger' ? 'bg-danger' : r.tone === 'credit' ? 'bg-credit' : 'bg-gradient-to-r from-blue to-cyan'}`}
                                  initial={{ width: 0 }} animate={{ width: `${r.pct}%` }} transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }} />
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </motion.div>
            )}
          </div>

          <div className="border-t border-white/[0.07] p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {qa.map((x, i) => (
                <button key={x.q} onClick={() => ask(i)} disabled={stage === 'typing' || stage === 'thinking'}
                  className={`rounded-full border px-3 py-1.5 text-left text-[12px] transition disabled:opacity-50 ${cur === i ? 'border-cyan/60 text-cyan' : 'border-white/10 text-fog hover:border-white/30 hover:text-white'}`}>{x.q}</button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-4 pr-2 text-[14px] text-fog/70">
              <span className="flex-1 truncate">Ask about clicks, conversions or payouts…</span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue text-white"><ArrowUp size={15} /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
