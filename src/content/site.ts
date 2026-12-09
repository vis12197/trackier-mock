/** Short, plain-language content for Claude-owned pages. Figures are illustrative for this mock. */

export const testimonials = [
  { name: 'Pradeep Sadu', role: 'Head of Growth', company: 'Wakefit', quote: 'Multiple pixel options let us follow the full user journey and finally trust our attribution.' },
  { name: 'Ashok Nain', role: 'Founder & CEO', company: 'ADZ Junction Media', quote: 'We crossed a million conversions in a single quarter with profit up nearly 98%.' },
  { name: 'Rachit Chugh', role: 'Senior Ops Manager', company: 'Cuelinks', quote: 'Our customer success manager is always one message away. Support is genuinely a 10 out of 10.' },
]

export type Module = {
  slug: string; name: string; title: string; lede: string; art: string
  blocks: { title: string; text: string; points: string[] }[]
  stats: { value: string; label: string }[]
  features: { title: string; text: string }[]
}

export const moduleContent: Module[] = [
  {
    slug: 'marketing-analytics', name: 'Marketing Analytics', art: 'analytics',
    title: 'Know what every partner is really worth.',
    lede: 'Clicks, sales and payouts from every partner in one live report.',
    blocks: [
      { title: 'One report instead of ten spreadsheets', text: 'Slice by partner, offer, country or device in seconds.', points: ['Real-time reporting', 'Custom dashboards per team', 'Scheduled exports to email and Sheets'] },
      { title: 'See the full journey, not only the last click', text: 'Compare first-click, last-click and custom attribution side by side.', points: ['Multi-touch attribution', 'Cohorts and LTV by partner', 'Sub-ID and placement level detail'] },
    ],
    stats: [{ value: '1B+', label: 'Events processed a month' }, { value: '<1 min', label: 'Data freshness' }, { value: '40+', label: 'Report dimensions' }, { value: '99.99%', label: 'Uptime' }],
    features: [{ title: 'Real-time tracking', text: 'Dashboards built around your own segments, locations and devices.' }, { title: 'Flexible reporting', text: 'Cohort analysis, global goal tracking and caps, shaped to your business.' }, { title: 'QR & coupon code tracking', text: 'Unique coupons and smart-link QR codes for every partner campaign.' }],
  },
  {
    slug: 'campaign-management', name: 'Campaign Management', art: 'campaigns',
    title: 'Launch a partner campaign before lunch.',
    lede: 'Offers, tracking links, payouts and partner approvals in one place.',
    blocks: [
      { title: 'Set it up once, share it everywhere', text: 'Create an offer, set the payout, and every approved partner gets a working link.', points: ['CPA, CPS, CPI and hybrid payouts', 'Caps, geos and device targeting', 'Bulk actions across campaigns'] },
      { title: 'Partners get a portal of their own', text: 'They find offers, grab links and check earnings without emailing you.', points: ['White-label partner portal', 'Creative and coupon library', 'Approval workflows'] },
    ],
    stats: [{ value: '700+', label: 'Integrations' }, { value: '5 min', label: 'To launch an offer' }, { value: '25+', label: 'Payout models' }, { value: '24/7', label: 'Support' }],
    features: [{ title: 'Campaign wizards', text: 'Guided setup and ready-made templates get a campaign live in minutes.' }, { title: 'Allowed traffic channels', text: 'Decide which traffic sources may run each campaign.' }, { title: 'Bulk targeting', text: 'Update many campaigns at once, or upload targeting rules by CSV.' }],
  },
  {
    slug: 'fraud-prevention', name: 'Fraud Prevention', art: 'fraud',
    title: 'Stop paying for clicks that were never people.',
    lede: 'Bots, click spam and fake installs are flagged before they reach your invoice.',
    blocks: [
      { title: 'Every click scored in real time', text: 'More than 30 signals check each click the moment it lands.', points: ['Data-centre and proxy detection', 'Click spamming and injection', 'Geo and device mismatch'] },
      { title: 'Rules you control', text: 'Block, review or allow by campaign, so strict rules never hurt good partners.', points: ['Custom thresholds', 'Review queue', 'Fraud reports for partner disputes'] },
    ],
    stats: [{ value: '30+', label: 'Fraud signals per click' }, { value: 'Real time', label: 'Blocking' }, { value: '12%', label: 'Average invalid traffic caught' }, { value: '0', label: 'Code changes needed' }],
    features: [{ title: 'Protect your budget', text: 'Invalid clicks, bots and fake sources are filtered in real time.' }, { title: 'Validate your traffic', text: 'Set separate fraud rules for every campaign and partner.' }, { title: 'AI-powered detection', text: 'Catches click fraud, geo fraud and invalid traffic across the funnel.' }],
  },
  {
    slug: 'automated-invoicing', name: 'Automated Invoicing', art: 'invoicing',
    title: 'Partner payouts that calculate themselves.',
    lede: 'Approved sales become invoices automatically, with every line traceable.',
    blocks: [
      { title: 'From tracked sale to invoice line', text: 'Commissions, tiers and bonuses are applied the moment sales are approved.', points: ['Tiered and bonus payouts', 'Multi-currency invoices', 'Tax fields per country'] },
      { title: 'Fewer disputes with partners', text: 'Partners see exactly which sales they were paid for.', points: ['Sale-level breakdowns', 'Rejected sales with reasons', 'Payment status in the portal'] },
    ],
    stats: [{ value: '90%', label: 'Less time on payouts' }, { value: '30+', label: 'Currencies' }, { value: '1 click', label: 'Bulk invoicing' }, { value: '100%', label: 'Traceable lines' }],
    features: [{ title: 'Cost ETL', text: 'Find the touchpoints that drain budget and fix them.' }, { title: 'Scaling payouts', text: 'Reward your best publishers with payouts that grow with performance.' }, { title: 'Delegated payment processing', text: 'Tax-compliant partner payments, handed off and on time.' }],
  },
  {
    slug: 'marketing-automation', name: 'Marketing Automation', art: 'automation',
    title: 'Rules that watch your campaigns for you.',
    lede: 'Pause weak traffic, boost winners and get alerts without logging in.',
    blocks: [
      { title: 'If this, then that, for partner marketing', text: 'Build rules on any metric and let them act around the clock.', points: ['Auto-pause and auto-boost', 'Budget and cap guards', 'Alerts to Slack and email'] },
      { title: 'Smart links that route traffic', text: 'Send each visitor to the offer most likely to convert for them.', points: ['Geo and device routing', 'Fallback offers', 'A/B splits'] },
    ],
    stats: [{ value: '24/7', label: 'Rules running' }, { value: '2×', label: 'ROAS reported by customers' }, { value: '50+', label: 'Rule triggers' }, { value: 'Slack', label: 'Native alerts' }],
    features: [{ title: 'Automated workflows', text: 'Multi-step workflows with scheduled actions.' }, { title: 'Smart links & deep links', text: 'Dynamic links that send each user to the most relevant offer or app screen.' }, { title: 'Offer checker & link tests', text: 'Check offers and test links before partners send traffic.' }],
  },
]
export const moduleBySlug = Object.fromEntries(moduleContent.map((m) => [m.slug, m]))

export type Industry = {
  slug: string; name: string; title: string; lede: string
  events: { name: string; paid?: boolean }[]
  pains: { title: string; text: string }[]
  modules: string[]
  stat: { value: string; label: string }
}

export const industryContent: Industry[] = [
  { slug: 'e-commerce', name: 'E-commerce', title: 'Pay partners for sales, not for clicks.', lede: 'Track every affiliate, coupon and creator sale, including returns.',
    events: [{ name: 'Product view' }, { name: 'Add to cart' }, { name: 'Purchase', paid: true }, { name: 'Return window closed' }],
    pains: [{ title: 'Coupon sites steal credit', text: 'See which partner actually started the journey.' }, { title: 'Returns eat margin', text: 'Hold commission until the return window closes.' }, { title: 'Too many partners to manage', text: 'Onboard and pay hundreds without extra headcount.' }],
    modules: ['marketing-analytics', 'automated-invoicing', 'fraud-prevention'], stat: { value: '+35%', label: 'Conversions in week one, reported by a customer' } },
  { slug: 'fintech', name: 'Fintech', title: 'Reward partners for verified customers.', lede: 'Pay on KYC and first transaction, not on installs that never activate.',
    events: [{ name: 'App install' }, { name: 'Sign-up' }, { name: 'KYC verified', paid: true }, { name: 'First transaction', paid: true }],
    pains: [{ title: 'Incentive abuse', text: 'Catch repeat sign-ups and device farms.' }, { title: 'Slow approvals', text: 'Postbacks fire the second KYC passes.' }, { title: 'Compliance', text: 'No personal data needs to leave your systems.' }],
    modules: ['fraud-prevention', 'marketing-analytics', 'automated-invoicing'], stat: { value: '<10s', label: 'From KYC approval to postback' } },
  { slug: 'banking', name: 'Banking', title: 'Grow accounts, cards and loans through partners.', lede: 'Pay partners for approved applications, with dashboards for every product line.',
    events: [{ name: 'Partner click' }, { name: 'Application submitted' }, { name: 'Application approved', paid: true }, { name: 'Card activated or loan disbursed', paid: true }],
    pains: [{ title: 'One view per product', text: 'Separate live dashboards for cards, loans and savings accounts.' }, { title: 'Fake applications', text: 'Screen out bot and duplicate applications before payout.' }, { title: 'Finding the right audience', text: 'Shift spend to partners whose leads actually get approved.' }],
    modules: ['marketing-analytics', 'fraud-prevention', 'campaign-management'], stat: { value: 'Real time', label: 'Reporting on every application' } },
  { slug: 'travel', name: 'Travel', title: 'Credit the partner who inspired the trip.', lede: 'Long booking windows, cancellations and multi-device journeys, handled.',
    events: [{ name: 'Search' }, { name: 'Booking' }, { name: 'Stay completed', paid: true }, { name: 'Review left' }],
    pains: [{ title: 'Long decision cycles', text: 'Attribution windows of up to 90 days.' }, { title: 'Cancellations', text: 'Commission only for completed stays.' }, { title: 'Many devices', text: 'Server-side tracking that survives cookie loss.' }],
    modules: ['marketing-analytics', 'campaign-management', 'automated-invoicing'], stat: { value: '90 days', label: 'Configurable attribution window' } },
  { slug: 'saas', name: 'SaaS', title: 'Grow recurring revenue through partners.', lede: 'Reward trials that turn into paying, renewing customers.',
    events: [{ name: 'Trial started' }, { name: 'Subscription created', paid: true }, { name: 'Upgrade', paid: true }, { name: 'Renewal' }],
    pains: [{ title: 'Recurring commissions', text: 'Pay a share of every renewal automatically.' }, { title: 'Long trials', text: 'Track trials that convert weeks later.' }, { title: 'Reseller programmes', text: 'Run referral, affiliate and reseller tiers together.' }],
    modules: ['campaign-management', 'automated-invoicing', 'marketing-analytics'], stat: { value: '12 months', label: 'Of recurring commission, tracked' } },
  { slug: 'creators', name: 'Creators & influencers', title: 'Turn creator posts into measurable sales.', lede: 'Give every creator a link and code, then pay them for the sales they drive.',
    events: [{ name: 'Reel view' }, { name: 'Link tap or code used' }, { name: 'Purchase', paid: true }, { name: 'Repeat purchase' }],
    pains: [{ title: 'Vanity metrics', text: 'Measure sales, not likes.' }, { title: 'Coupon codes without links', text: 'Code-based tracking for offline and stories.' }, { title: 'Hundreds of creators', text: 'One portal for briefs, links and earnings.' }],
    modules: ['campaign-management', 'marketing-analytics', 'automated-invoicing'], stat: { value: '1 link', label: 'Per creator, for every platform' } },
  { slug: 'networks', name: 'Media & networks', title: 'Run your network on Trackier.', lede: 'Manage advertisers, publishers and margins on one white-label platform.',
    events: [{ name: 'Publisher click' }, { name: 'Advertiser postback' }, { name: 'Conversion approved', paid: true }, { name: 'Publisher paid' }],
    pains: [{ title: 'Margin leaks', text: 'See margin per offer and publisher, live.' }, { title: 'Fraud from sub-publishers', text: 'Score every click before you pay out.' }, { title: 'Manual billing', text: 'Invoices both ways, generated automatically.' }],
    modules: ['fraud-prevention', 'automated-invoicing', 'marketing-automation'], stat: { value: '1M+', label: 'Conversions in a quarter, reported by a customer' } },
]
export const industryBySlug = Object.fromEntries(industryContent.map((i) => [i.slug, i]))

/** Customer voices from trackier.com, shortened. */
export const wall = [
  { name: 'Rachit Chugh', role: 'Senior Operations Manager, Cuelinks', quote: 'Our CSM goes above and beyond. Support is a 10 out of 10.' },
  { name: 'Vijay Tiwari', role: 'Business Head, JioCoupons', quote: 'A solid 10: strong features, great support and a measurable impact on our marketing.' },
  { name: 'Rohit Arora', role: 'VP Mobile, Xapads Media', quote: 'Our industry changes every day, and Trackier keeps up every single time.' },
  { name: 'Surendra Tiwari', role: 'Founder & CEO, Refpay Media', quote: 'Choosing Trackier for tracking was a wise call. Support is quick and genuinely helpful.' },
  { name: 'Pradeep Sadu', role: 'Head of Growth, Wakefit', quote: 'Multiple pixel options made tracking the full user journey a breeze.' },
  { name: 'Sahil Singhani', role: 'VP Affiliate Marketing, GrabOn', quote: 'One platform covers everything, from campaign docs and insertion orders to MoUs.' },
  { name: 'Yana Ivanova', role: 'Affiliate Marketing Lead, Exness', quote: 'Flexible macros and smooth integration streamlined tracking across all our traffic sources.' },
  { name: 'Siddharth Sehra', role: 'Founder & CEO, Performance Launchpad', quote: 'Automation and real-time optimisation doubled our ROAS and saved hours of manual work.' },
  { name: 'Ajay Choudhary', role: 'Founder & CEO, Nomadz Digital', quote: 'We run 1,000+ campaigns across continents with twice the efficiency.' },
  { name: 'Himanshi Arora', role: 'BD & Operations Manager, Affilsoft', quote: 'Real-time tracking and accurate attribution grew our conversions by over 25%.' },
  { name: 'Ankit Agnihotri', role: 'Sr. Delivery Executive, Optiminastic', quote: '2x revenue growth and 238,000+ clicks tracked, without added complexity.' },
  { name: 'Ashok Nain', role: 'Founder & CEO, ADZ Junction Media', quote: '98% profit growth and over a million conversions in a single quarter.' },
  { name: 'Anurag Srivastava', role: 'Chief Business Officer, Affnads', quote: 'Conversions up 35% in a week, with cleaner traffic and no extra spend.' },
  { name: 'Sravya Rasamsetty', role: 'Delivery Operations, Profuse Services', quote: 'Manual work cut in half, and our campaigns perform better.' },
  { name: 'Rohit Jain', role: 'Co-Founder, AdzCircle Media', quote: 'Fraud filters and payout automation made us faster, more reliable and ready to grow.' },
  { name: 'Mohd Shafer Khan', role: 'Founder, Neticor Media', quote: 'More campaigns, fewer errors, less fraud and stronger advertiser relationships.' },
]

export const ratings = [
  { site: 'G2', score: '4.7', of: '5', stars: 4.7 },
  { site: 'Capterra', score: '4.3', of: '5', stars: 4.3 },
  { site: 'TrustRadius', score: '8', of: '10', stars: 4 },
]

export const homeFaq = [
  { q: 'What is a performance marketing platform?', a: 'Software that lets you pay for measurable results, such as sales, sign-ups or installs, and see exactly what each partner and channel delivered for your spend.' },
  { q: 'What are some examples of performance marketing?', a: 'Commission on affiliate sales (CPS), a fee per sign-up or KYC (CPA), per app install (CPI) and pay-per-click. You pay only when the result happens.' },
  { q: 'How does Trackier help improve campaign performance?', a: 'Attribution shows which touchpoints really drive conversions, so you can move budget to the partners and channels with the best return.' },
  { q: 'How does Trackier help manage affiliate programmes?', a: 'Real-time tracking, automated payouts, fraud prevention and a partner portal in one place, so a small team can run hundreds of partners.' },
  { q: 'Can Trackier track users across devices?', a: 'Yes. Server-side postbacks and user-level matching follow the journey across devices and countries, so every conversion is credited correctly.' },
]
