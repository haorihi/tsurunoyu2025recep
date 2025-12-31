import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { content } from '../content'

interface PasswordGateProps {
  onAuthenticated: () => void
}

const CORRECT_PASSWORD = '2025'  // パスワードはセキュリティ上、content.tsには含めない

export function PasswordGate({ onAuthenticated }: PasswordGateProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  useEffect(() => {
    // 既に認証済みかチェック
    const isAuthenticated = sessionStorage.getItem('tsurunoyu-auth')
    if (isAuthenticated === 'true') {
      onAuthenticated()
    }
  }, [onAuthenticated])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (password === CORRECT_PASSWORD) {
      sessionStorage.setItem('tsurunoyu-auth', 'true')
      onAuthenticated()
    } else {
      setError(true)
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
      setTimeout(() => setError(false), 2000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] px-4">
      {/* 温かみのある背景装飾 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#F0C4A8]/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#E8D5C4]/40 to-transparent rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-7xl md:text-8xl font-light mb-4 tracking-tight"
          >
            <span className="text-[#C4956A]">
              2025
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl font-light text-[#2D2926] tracking-widest"
          >
            {content.password.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm text-[#8B8178] mt-3 tracking-wider"
          >
            {content.password.subtitle}
          </motion.p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="space-y-5"
        >
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={content.password.placeholder}
              className={`w-full px-6 py-4 bg-white border-2 rounded-2xl text-[#2D2926] placeholder-[#B8AFA8] focus:outline-none transition-all duration-300 shadow-sm ${
                error
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-[#E8E0D8] focus:border-[#C4956A]'
              }`}
              autoFocus
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-red-500 text-sm text-center"
              >
                {content.password.errorMessage}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-[#C4956A] text-white rounded-2xl font-medium hover:bg-[#A67B4F] transition-all duration-300 shadow-lg shadow-[#C4956A]/20"
          >
            {content.password.buttonText}
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  )
}
