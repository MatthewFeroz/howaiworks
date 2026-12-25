import { useLayoutEffect } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import HomePage from './pages/HomePage'
import TokenizerPage from './pages/TokenizerPage'
import EmbeddingsPage from './pages/EmbeddingsPage'
import CloudVsLocalPage from './pages/CloudVsLocalPage'
import AttentionPage from './pages/AttentionPage'
import AboutPage from './pages/AboutPage'
import ResourcesPage from './pages/ResourcesPage'
import WhatIsAIPage from './pages/WhatIsAIPage'
import Navbar from './components/Navbar'
import { useWebLLM } from './hooks/useWebLLM'

export default function App() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const webllm = useWebLLM({ autoLoad: location.pathname === '/run' })

  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [location.key, navigationType])

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: ['/', '/about', '/resources'].includes(location.pathname) ? 52 : 88 }}>
        <AnimatePresence mode="wait">
          <div key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/what-is-ai" element={<WhatIsAIPage />} />
              <Route path="/tokenize" element={<TokenizerPage />} />
              <Route path="/understand" element={<EmbeddingsPage />} />
              <Route path="/attention" element={<AttentionPage />} />
              <Route path="/run" element={<CloudVsLocalPage webllm={webllm} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
            </Routes>
          </div>
        </AnimatePresence>
      </div>
    </>
  )
}
