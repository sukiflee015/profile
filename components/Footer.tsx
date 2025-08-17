'use client'

import { motion } from 'framer-motion'

const Footer = () => {
  const socialLinks = [
    { icon: 'fab fa-linkedin', url: '#', label: 'LinkedIn' },
    { icon: 'fab fa-github', url: '#', label: 'GitHub' },
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' }
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 dark:bg-slate-900 light:bg-gray-100 py-8">
      <div className="container">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600">
            &copy; {currentYear} John Doe. All rights reserved.
          </p>
          <div className="flex space-x-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                className="w-10 h-10 flex items-center justify-center bg-indigo-500/10 dark:bg-indigo-500/10 light:bg-indigo-100/80 border-2 border-indigo-500/30 dark:border-indigo-500/30 light:border-indigo-300/50 rounded-full text-indigo-500 dark:text-indigo-400 light:text-indigo-600 hover:bg-indigo-500 dark:hover:bg-indigo-500 light:hover:bg-indigo-600 hover:text-white dark:hover:text-white light:hover:text-white transition-all duration-300"
                aria-label={link.label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className={link.icon}></i>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer