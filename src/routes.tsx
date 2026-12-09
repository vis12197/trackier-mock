import type { ReactElement } from 'react'
import { Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Developers from './pages/Developers'
import { ModulePage, PlatformIndex } from './pages/platform'
import { IndustryPage, SolutionsIndex } from './pages/solutions'
import { Contact, Demo, Trial } from './pages/forms'
import { BlogPost, Blogs, Careers, CaseStudies, CaseStudy, Glossary, KnowledgeBase, Newsroom, Privacy, Security, Terms, WhoWeAre } from './pages/content-pages'
import { industries, modules } from './content/nav'

export const routes: { path: string; element: ReactElement }[] = [
  { path: '/', element: <Home /> },
  { path: '/platform', element: <PlatformIndex /> },
  { path: '/platform/:slug', element: <ModulePage /> },
  { path: '/solutions', element: <SolutionsIndex /> },
  { path: '/solutions/:slug', element: <IndustryPage /> },
  { path: '/pricing', element: <Pricing /> },
  { path: '/developers', element: <Developers /> },
  { path: '/request-demo', element: <Demo /> },
  { path: '/free-trial', element: <Trial /> },
  { path: '/contact-us', element: <Contact /> },
  { path: '/who-we-are', element: <WhoWeAre /> },
  { path: '/careers', element: <Careers /> },
  { path: '/newsroom', element: <Newsroom /> },
  { path: '/security-and-compliance', element: <Security /> },
  { path: '/blogs', element: <Blogs /> },
  { path: '/blogs/:slug', element: <BlogPost /> },
  { path: '/case-studies', element: <CaseStudies /> },
  { path: '/case-studies/:slug', element: <CaseStudy /> },
  { path: '/glossary', element: <Glossary /> },
  { path: '/knowledge-base', element: <KnowledgeBase /> },
  { path: '/privacy-policy', element: <Privacy /> },
  { path: '/terms-of-service', element: <Terms /> },
  // trackier.com-style top-level aliases
  ...modules.map((m) => ({ path: `/${m.slug}`, element: <Navigate to={`/platform/${m.slug}`} replace /> })),
  ...industries.map((i) => ({ path: `/${i.slug}`, element: <Navigate to={`/solutions/${i.slug}`} replace /> })),
]
