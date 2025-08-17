'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const Education = () => {
  const { t } = useLanguage()
  const educations = [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'University of Technology',
      period: '2015 - 2019',
      description: 'Focused on software engineering, web development, and computer science fundamentals. Graduated with honors.',
      icon: 'fas fa-graduation-cap'
    },
    {
      degree: 'Full Stack Web Development',
      institution: 'Online Coding Bootcamp',
      period: '2018',
      description: 'Intensive 6-month program covering modern web development technologies including React, Node.js, and database management.',
      icon: 'fas fa-certificate'
    }
  ]

  return (
    <section id="education" className="py-20">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">{t('education.title')}</h2>
          <p className="section-subtitle">{t('education.subtitle')}</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educations.map((education, index) => (
            <motion.div
              key={index}
              className="card text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl text-indigo-500 mb-6">
                <i className={education.icon}></i>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-200 mb-2">
                {education.degree}
              </h3>
              <h4 className="text-lg text-indigo-500 mb-3">
                {education.institution}
              </h4>
              <span className="inline-block text-sm text-slate-400 mb-4 px-3 py-1 bg-indigo-500/10 rounded-full">
                {education.period}
              </span>
              <p className="text-slate-300 leading-relaxed">
                {education.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education