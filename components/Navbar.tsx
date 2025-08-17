'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  const navItems = [
    { name: t('nav.home'), id: 'home' },
    { name: t('nav.about'), id: 'about' },
    { name: t('nav.skills'), id: 'skills' },
    { name: t('nav.experience'), id: 'experience' },
    { name: t('nav.education'), id: 'education' },
    { name: t('nav.contact'), id: 'contact' },
  ]

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 dark:bg-slate-900/95 light:bg-white/95 backdrop-blur-sm shadow-lg shadow-slate-900/50 dark:shadow-slate-900/50 light:shadow-gray-200/50'
          : 'bg-slate-900/80 dark:bg-slate-900/80 light:bg-white/80 backdrop-blur-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-semibold text-indigo-500 dark:text-indigo-400 light:text-indigo-600 cursor-pointer hover:text-purple-500 dark:hover:text-purple-400 light:hover:text-purple-600 transition-colors">
            <button onClick={() => scrollToSection('home')}>
              Portfolio
            </button>
          </div>
          
          <ul className={`hidden md:flex space-x-8 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
            {navItems.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  className="nav-link py-2"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.name}
                </button>
              </motion.li>
            ))}
          </ul>
          
          {/* Mobile menu */}
          <div className={`md:hidden fixed inset-0 bg-slate-900/95 dark:bg-slate-900/95 light:bg-white/95 backdrop-blur-sm transition-all duration-300 ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}>
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  className="nav-link text-2xl"
                  onClick={() => scrollToSection(item.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </div>
          
          <div
            className={`md:hidden flex flex-col cursor-pointer space-y-1 ${
              isMobileMenuOpen ? 'fixed top-6 right-6 z-50' : ''
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-slate-200 dark:bg-slate-200 light:bg-slate-600 transition-transform duration-300 ${
              isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}></span>
            <span className={`block w-6 h-0.5 bg-slate-200 dark:bg-slate-200 light:bg-slate-600 transition-opacity duration-300 ${
              isMobileMenuOpen ? 'opacity-0' : ''
            }`}></span>
            <span className={`block w-6 h-0.5 bg-slate-200 dark:bg-slate-200 light:bg-slate-600 transition-transform duration-300 ${
              isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}></span>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar