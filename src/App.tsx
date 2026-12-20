import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { CursorProvider } from './context/CursorContext'
import { TransitionProvider } from './context/TransitionContext'
import { HairlineGrid } from './components/HairlineGrid'
import { Preloader } from './components/Preloader'
import { Navbar } from './components/Navbar'
import { LiveClock } from './components/LiveClock'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <CursorProvider>
          <TransitionProvider>
            <div className="relative min-h-screen bg-white text-ink">
              <Preloader />
              <HairlineGrid />
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/works/:slug" element={<ProjectDetailPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <Footer />
              <LiveClock />
            </div>
          </TransitionProvider>
        </CursorProvider>
      </HashRouter>
    </MotionConfig>
  )
}
