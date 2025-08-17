'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [currentRole, setCurrentRole] = useState(0)
  const { t } = useLanguage()
  const fullText = 'Sukiflee Dolohchetae'
  const roles = [
    t('hero.roles.developer'),
    t('hero.roles.qa'), 
    t('hero.roles.data'),
    t('hero.roles.automation')
  ]

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1))
      index++
      if (index >= fullText.length) {
        clearInterval(timer)
        // Start cursor blinking
        const cursorTimer = setInterval(() => {
          setShowCursor(prev => !prev)
        }, 500)
        return () => clearInterval(cursorTimer)
      }
    }, 150)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setCurrentRole(prev => (prev + 1) % roles.length)
    }, 3000)

    return () => clearInterval(roleTimer)
  }, [])

  const downloadCV = () => {
    const a = document.createElement('a')
    a.href = '/Sukiflee_Dolohchetae_CV.pdf'
    a.download = 'Sukiflee_Dolohchetae_CV.pdf'
    a.target = '_blank'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const socialLinks = [
    { icon: 'fab fa-linkedin', url: '#', label: 'LinkedIn' },
    { icon: 'fab fa-github', url: '#', label: 'GitHub' },
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' },
    { icon: 'fab fa-instagram', url: '#', label: 'Instagram' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-hero-gradient dark:bg-hero-gradient light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 dark:opacity-10 light:opacity-5">
        <div className="absolute top-20 left-10 w-20 h-20 bg-indigo-500/20 dark:bg-indigo-500/20 light:bg-indigo-400/30 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/20 dark:bg-purple-500/20 light:bg-purple-400/30 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-cyan-500/20 dark:bg-cyan-500/20 light:bg-cyan-400/30 rounded-full blur-xl animate-float" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-40 right-10 w-16 h-16 bg-pink-500/20 dark:bg-pink-500/20 light:bg-pink-400/30 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="container relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="w-48 h-48 md:w-56 md:h-56 mx-auto mb-8 rounded-full overflow-hidden border-4 border-indigo-500 dark:border-indigo-400 light:border-indigo-600 shadow-2xl shadow-indigo-500/30 dark:shadow-indigo-500/30 light:shadow-indigo-600/20 animate-float animate-glow"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <img 
              src="/profile.jpg" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <motion.h1
            className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 text-gradient min-h-[60px] sm:min-h-[80px] md:min-h-[100px] lg:min-h-[120px] leading-tight tracking-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            style={{ 
              textShadow: '0 0 40px rgba(99, 102, 241, 0.3)',
              letterSpacing: '-0.02em'
            }}
          >
            {displayedText}
            {showCursor && <span className="animate-pulse">|</span>}
          </motion.h1>
          
          <motion.p
            className="text-elegant text-xl md:text-2xl text-purple-400 dark:text-purple-400 light:text-purple-600 mb-6 font-medium h-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <motion.span
              key={currentRole}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {roles[currentRole]}
            </motion.span>
          </motion.p>
          
          <motion.p
            className="font-body text-base md:text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            {t('hero.description')}
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <button className="btn btn-primary" onClick={scrollToContact}>
              {t('hero.getInTouch')}
            </button>
            <button className="btn btn-secondary" onClick={downloadCV}>
              <i className="fas fa-download"></i> {t('hero.downloadCV')}
            </button>
          </motion.div>
          
          <motion.div
            className="flex justify-center space-x-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                className="social-link"
                aria-label={link.label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className={link.icon}></i>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      >
        <button
          className="text-indigo-500 dark:text-indigo-400 light:text-indigo-600 hover:text-purple-500 dark:hover:text-purple-400 light:hover:text-purple-600 transition-colors text-2xl"
          onClick={() => {
            const element = document.getElementById('about')
            if (element) element.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <i className="fas fa-chevron-down"></i>
        </button>
      </motion.div>
    </section>
  )
}

export default Hero