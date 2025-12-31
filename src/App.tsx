import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PasswordGate } from './components/PasswordGate'
import { Hero } from './components/Hero'
import { Encounter } from './components/Encounter'
import { Journey } from './components/Journey'
import { Gallery } from './components/Gallery'
import { Storm } from './components/Storm'
import { Closing } from './components/Closing'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function MainContent() {
  useSmoothScroll()

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative"
    >
      <Hero />
      <Encounter />
      <Journey />
      <Gallery />
      <Storm />
      <Closing />
    </motion.main>
  )
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if already authenticated
    const auth = sessionStorage.getItem('tsurunoyu-auth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-white text-xl"
        >
          Loading...
        </motion.div>
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <motion.div
          key="password"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <PasswordGate onAuthenticated={() => setIsAuthenticated(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <MainContent />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
