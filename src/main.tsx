import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './index.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { routes } from './routes'

gsap.registerPlugin(ScrollTrigger)
let lenis: Lenis | null = null

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis?.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null }
  }, [])
}

function Layout() {
  useSmoothScroll()
  const { pathname } = useLocation()
  useEffect(() => {
    lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname])
  return (
    <div className="grain">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
      <Navbar />
      <main id="main"><Outlet /></main>
      <Footer />
    </div>
  )
}

function NotFound() {
  return (
    <section className="wrap flex min-h-[80vh] flex-col items-center justify-center pt-28 text-center">
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-cyan">404 · click not attributed</p>
      <h1 className="mega mt-6">Lost <span className="serif glow-text">in the funnel.</span></h1>
      <p className="lede mt-6 max-w-md">This link may be old or mistyped.</p>
      <Link to="/" className="btn-blue mt-10">Back to the homepage</Link>
    </section>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {routes.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
