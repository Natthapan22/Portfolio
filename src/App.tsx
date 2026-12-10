import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Loader } from './components/Loader'
import { Nav } from './components/Nav'
import { scrollTop, SmoothScroll } from './components/SmoothScroll'
import { ThemeProvider } from './lib/theme'
import Home from './pages/Home'

// Home ships in the main bundle; the other pages are split out.
const About = lazy(() => import('./pages/About'))
const Skills = lazy(() => import('./pages/Skills'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Experience = lazy(() => import('./pages/Experience'))
const Contact = lazy(() => import('./pages/Contact'))
const Agents = lazy(() => import('./pages/Agents'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Page({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, filter: 'blur(6px)' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  const p = (el: React.ReactNode) => <Page>{el}</Page>
  return (
    <AnimatePresence mode="wait" onExitComplete={scrollTop}>
      <Suspense key={location.pathname} fallback={<div className="min-h-screen" />}>
        <Routes location={location}>
          <Route path="/" element={p(<Home />)} />
          <Route path="/about" element={p(<About />)} />
          <Route path="/skills" element={p(<Skills />)} />
          <Route path="/projects" element={p(<Projects />)} />
          <Route path="/projects/:slug" element={p(<ProjectDetail />)} />
          <Route path="/experience" element={p(<Experience />)} />
          <Route path="/contact" element={p(<Contact />)} />
          <Route path="/agents" element={p(<Agents />)} />
          <Route path="*" element={p(<NotFound />)} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <SmoothScroll />
        <Loader />
        <Cursor />
        <Nav />
        <main id="main"><AnimatedRoutes /></main>
        <Footer />
      </HashRouter>
    </ThemeProvider>
  )
}
