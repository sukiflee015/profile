'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const About = () => {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-20 bg-slate-800/50 dark:bg-slate-800/50 light:bg-gray-50/80">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">{t('about.title')}</h2>
          <p className="section-subtitle">{t('about.subtitle')}</p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 mb-6 leading-relaxed">
              {t('about.paragraph1')}
            </p>
            <p className="text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 mb-8 leading-relaxed">
              {t('about.paragraph2')}
            </p>
            <p className="text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed">
              {t('about.paragraph3')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About