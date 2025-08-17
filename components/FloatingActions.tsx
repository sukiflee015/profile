'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/contexts/ThemeContext'
import { useLanguage } from '@/contexts/LanguageContext'

const FloatingActions = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()


  const toggleConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const actions = [
    {
      icon: language === 'en' ? 'TH' : 'EN',
      label: language === 'en' ? 'ไทย' : 'English',
      color: 'bg-purple-500',
      action: () => {
        const newLang = language === 'en' ? 'th' : 'en'
        setLanguage(newLang)
      }
    },
    {
      icon: theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon',
      label: theme === 'dark' ? (language === 'en' ? 'Light Mode' : 'โหมดสว่าง') : (language === 'en' ? 'Dark Mode' : 'โหมดมืด'),
      color: theme === 'dark' ? 'bg-yellow-500' : 'bg-indigo-600',
      action: toggleTheme
    },
    {
      icon: 'fas fa-star',
      label: t('actions.celebrate'),
      color: 'bg-pink-500',
      action: toggleConfetti
    }
  ]

  return (
    <>
      {/* Confetti Effect */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500"
                initial={{
                  x: window.innerWidth / 2,
                  y: window.innerHeight / 2,
                  rotate: 0,
                  scale: 0
                }}
                animate={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  rotate: 360,
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  delay: Math.random() * 0.5,
                  ease: "easeOut"
                }}
                style={{
                  background: `hsl(${Math.random() * 360}, 70%, 60%)`
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-[9999] no-print">
        <div className="relative">
          {/* Action Items */}
          <AnimatePresence>
            {isOpen && (
              <div className="absolute bottom-16 right-0 space-y-4">
                {actions.map((action, index) => (
                  <motion.button
                    key={index}
                    className={`w-14 h-14 ${action.color} rounded-full text-white shadow-lg hover:scale-110 transition-transform flex items-center justify-center group relative z-10`}
                    initial={{ opacity: 0, y: 20, scale: 0 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      console.log(`Button ${index} clicked:`, action.label)
                      action.action()
                    }}
                    whileHover={{ rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {action.icon.startsWith('fas') ? (
                      <i className={action.icon}></i>
                    ) : (
                      <span className="text-lg">{action.icon}</span>
                    )}
                    
                    {/* Tooltip */}
                    <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-slate-800 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                      {action.label}
                      <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-slate-800"></div>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Main Button */}
          <motion.button
            className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-[10000] relative"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: isOpen ? 45 : 0 }}
          >
            <i className={isOpen ? 'fas fa-times' : 'fas fa-magic'}></i>
          </motion.button>

          {/* Pulse Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-indigo-500"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.7, 0, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>


    </>
  )
}

export default FloatingActions