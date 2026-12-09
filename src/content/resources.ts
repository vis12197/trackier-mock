/** Mock editorial content. Written for this rebuild; figures are illustrative. */
export type Post = { slug: string; title: string; excerpt: string; tag: string; date: string; read: string; art: string; body: { h?: string; p: string }[] }

export const posts: Post[] = [
  { slug: 'server-side-tracking-guide', tag: 'Tracking', date: '2 Dec 2026', read: '7 min', art: 'integrations',
    title: 'Server-side tracking: the 2027 guide for partner marketers',
    excerpt: 'Cookies are fading. Here is how postbacks and S2S tracking keep every partner sale attributed.',
    body: [
      { p: 'Browser cookies now expire in days, not months, and many never get set at all. For partner programmes that pay on a sale weeks after the click, that means lost commissions and angry partners.' },
      { h: 'How server-to-server tracking works', p: 'Instead of relying on the browser, the click ID is stored when the visitor lands and sent back from your server when the sale happens. Nothing depends on a cookie surviving.' },
      { h: 'What to set up first', p: 'Start with your highest-value event, usually the purchase or the KYC approval. Fire the postback from the same system that confirms the order, so refunds and cancellations can update it later.' },
      { h: 'Keep a pixel as a fallback', p: 'Run both during migration and compare the numbers daily. When server-side matches or beats the pixel for two weeks, switch your partners over.' },
    ] },
  { slug: 'affiliate-fraud-patterns', tag: 'Fraud', date: '18 Nov 2026', read: '6 min', art: 'fraud',
    title: 'Five affiliate fraud patterns we saw most this year',
    excerpt: 'From click injection to cookie stuffing: what they look like in your data, and how to stop paying for them.',
    body: [
      { p: 'Across the programmes we analysed, roughly one click in eight was invalid. Most of it came from five repeatable patterns.' },
      { h: '1. Click spamming', p: 'Huge click volumes with almost no conversions, timed to claim organic installs. Watch click-to-install time: real users take minutes, spam takes hours.' },
      { h: '2. Data-centre traffic', p: 'Visits from cloud hosting IP ranges. Real shoppers do not browse from server farms.' },
      { h: '3. Cookie stuffing', p: 'Hidden iframes drop an affiliate cookie on visitors who never clicked. The tell is a near-zero time between click and sale.' },
      { h: '4. Incentive abuse', p: 'Repeat sign-ups from the same device to farm a payout. Device fingerprints catch it.' },
      { h: '5. Geo mismatch', p: 'Traffic claiming to be from your target country, routed through proxies. Compare IP, timezone and language.' },
    ] },
  { slug: 'creator-programme-playbook', tag: 'Creators', date: '4 Nov 2026', read: '8 min', art: 'campaigns',
    title: 'The creator programme playbook: from 10 to 1,000 creators',
    excerpt: 'Links, codes, tiers and payouts that scale without hiring a team of ten.',
    body: [
      { p: 'Most creator programmes stall at around 50 creators, when spreadsheets and manual payouts stop scaling.' },
      { h: 'Give every creator a link and a code', p: 'Stories and podcasts need codes; posts and bios need links. Track both to the same creator profile.' },
      { h: 'Pay on sales, reward on tiers', p: 'A base commission keeps it fair, while tier bonuses keep your best creators motivated.' },
      { h: 'Automate the boring part', p: 'Approvals, invoices and payout statements should generate themselves from tracked sales.' },
    ] },
  { slug: 'partner-payouts-automation', tag: 'Finance', date: '21 Oct 2026', read: '5 min', art: 'invoicing',
    title: 'Why your finance team hates partner payouts (and how to fix it)',
    excerpt: 'Disputes, duplicate sales and currency headaches, solved with traceable invoice lines.',
    body: [
      { p: 'Partner payouts sit between marketing data and finance systems, so nobody fully owns them.' },
      { h: 'Make every line traceable', p: 'Each invoice line should link back to the sales it pays for. Disputes then take minutes instead of weeks.' },
      { h: 'Approve, then pay', p: 'Hold commission until the return or cancellation window closes, and pay automatically after that.' },
    ] },
]
export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]))

export type Case = { slug: string; company: string; logo: string; industry: string; headline: string; metric: string; metricLabel: string; challenge: string; solution: string; results: string[] }
export const cases: Case[] = [
  { slug: 'adz-junction', company: 'ADZ Junction Media', logo: '', industry: 'Ad network', headline: 'A million conversions in one quarter', metric: '+98%', metricLabel: 'profit growth',
    challenge: 'Fast-growing network traffic was outpacing manual reporting and billing, and margin leaks were hard to spot.',
    solution: 'Moved advertisers and publishers onto Trackier, with automated invoicing both ways and real-time margin reports.',
    results: ['1M+ conversions tracked in a single quarter', 'Profit up nearly 98%', 'Billing time cut from days to minutes'] },
  { slug: 'wakefit', company: 'Wakefit', logo: '', industry: 'E-commerce', headline: 'Attribution the growth team finally trusts', metric: '100%', metricLabel: 'journey visibility',
    challenge: 'Multiple affiliate and coupon partners claimed the same sales, and the team could not see the full customer journey.',
    solution: 'Multiple pixel and postback options tracked every step, with clear rules for which partner gets credit.',
    results: ['Full-funnel visibility across partners', 'Fewer duplicate commission claims', 'Faster partner approvals'] },
  { slug: 'performance-launchpad', company: 'Performance Launchpad', logo: '', industry: 'Agency', headline: 'ROAS doubled across client campaigns', metric: '2×', metricLabel: 'return on ad spend',
    challenge: 'Client budgets were spread across partners with no way to tell which ones actually drove profitable sales.',
    solution: 'Automation rules paused weak traffic and moved budget to the top partners automatically.',
    results: ['ROAS doubled within two months', 'Budget shifted to winners automatically', 'Weekly client reporting automated'] },
]
export const caseBySlug = Object.fromEntries(cases.map((c) => [c.slug, c]))

export const glossary: { term: string; def: string }[] = [
  { term: 'Attribution window', def: 'How long after a click a sale can still be credited to the partner.' },
  { term: 'CPA', def: 'Cost per action: the partner is paid when a defined action, like a sign-up, happens.' },
  { term: 'CPI', def: 'Cost per install: payment for each app install a partner drives.' },
  { term: 'CPS', def: 'Cost per sale: commission paid as a share of, or fixed amount per, sale.' },
  { term: 'Click spamming', def: 'Fraud that fires large numbers of fake clicks to claim credit for organic conversions.' },
  { term: 'Cookie stuffing', def: 'Fraud that drops affiliate cookies on visitors who never clicked a partner link.' },
  { term: 'Deep link', def: 'A link that opens a specific screen inside an app instead of its home screen.' },
  { term: 'EPC', def: 'Earnings per click: the average a partner earns for each click they send.' },
  { term: 'Last-click attribution', def: 'A model that gives all the credit for a sale to the final partner clicked.' },
  { term: 'Multi-touch attribution', def: 'A model that shares credit across every partner in the customer journey.' },
  { term: 'Postback', def: 'A server-to-server message that reports a conversion back to the tracking platform.' },
  { term: 'Sub-ID', def: 'An extra parameter partners add to links to track placements or sources.' },
  { term: 'White-label portal', def: 'A partner dashboard branded as your own, not as the platform vendor.' },
]

export const kb: { title: string; count: number; items: string[] }[] = [
  { title: 'Getting started', count: 14, items: ['Create your first campaign', 'Invite partners', 'Set up a tracking domain'] },
  { title: 'Tracking & postbacks', count: 22, items: ['Server-to-server postbacks', 'Pixel tracking', 'Testing a conversion'] },
  { title: 'Fraud prevention', count: 9, items: ['Turn on fraud rules', 'Review queue', 'Reading the fraud report'] },
  { title: 'Invoicing & payouts', count: 11, items: ['Commission tiers', 'Generate invoices', 'Multi-currency payouts'] },
  { title: 'Integrations', count: 31, items: ['Shopify', 'AppsFlyer & Adjust', 'Slack alerts'] },
  { title: 'API & developers', count: 18, items: ['API authentication', 'Reporting API', 'Webhooks'] },
]

export const news = [
  { date: 'Nov 2026', title: 'Trackier launches MCP server so teams can ask AI about their campaigns' },
  { date: 'Sep 2026', title: 'Trackier named a High Performer in G2’s Fall 2026 report' },
  { date: 'Jul 2026', title: 'New automated invoicing adds 30+ currencies' },
  { date: 'Apr 2026', title: 'Trackier opens Dubai office to serve MENA networks' },
]

export const jobs = [
  { title: 'Web Developer, Marketing Technology & Integrations', team: 'Marketing', place: 'Gurugram · Hybrid' },
  { title: 'Senior Backend Engineer (Go)', team: 'Engineering', place: 'Bengaluru · Hybrid' },
  { title: 'Customer Success Manager, MENA', team: 'Customer Success', place: 'Dubai' },
  { title: 'Product Designer', team: 'Product', place: 'Remote · India' },
  { title: 'Account Executive, Networks', team: 'Sales', place: 'Gurugram' },
]
