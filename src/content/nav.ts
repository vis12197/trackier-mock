export const modules = [
  { slug: 'marketing-analytics', name: 'Marketing Analytics', line: 'Live revenue by partner', art: 'analytics' },
  { slug: 'campaign-management', name: 'Campaign Management', line: 'Offers, links and payouts', art: 'campaigns' },
  { slug: 'fraud-prevention', name: 'Fraud Prevention', line: 'Block bots before you pay', art: 'fraud' },
  { slug: 'automated-invoicing', name: 'Automated Invoicing', line: 'Payouts that calculate themselves', art: 'invoicing' },
  { slug: 'marketing-automation', name: 'Marketing Automation', line: 'Rules that run 24/7', art: 'automation' },
]
export const industries = [
  { slug: 'e-commerce', name: 'E-commerce' },
  { slug: 'fintech', name: 'Fintech' },
  { slug: 'banking', name: 'Banking' },
  { slug: 'travel', name: 'Travel' },
  { slug: 'saas', name: 'SaaS' },
  { slug: 'creators', name: 'Creators & influencers' },
  { slug: 'networks', name: 'Media & networks' },
]
export const resources = [
  { to: '/blogs', name: 'Blog' },
  { to: '/case-studies', name: 'Case studies' },
  { to: '/glossary', name: 'Glossary' },
  { to: '/knowledge-base', name: 'Knowledge base' },
  { to: '/developers', name: 'Developers & API' },
]
export const company = [
  { to: '/who-we-are', name: 'Who we are' },
  { to: '/careers', name: 'Careers' },
  { to: '/newsroom', name: 'Newsroom' },
  { to: '/security-and-compliance', name: 'Security & compliance' },
  { to: '/contact-us', name: 'Contact us' },
]
export const art = (name: string) => `/images/3d/${name}.webp`
