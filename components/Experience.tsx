'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const Experience = () => {
  const { t } = useLanguage()
  const experiences = [
    {
      title: 'Senior Frontend Developer',
      company: 'Tech Company Inc.',
      period: '2022 - Present',
      description: 'Lead frontend development for multiple web applications, mentoring junior developers and implementing best practices for scalable and maintainable code.'
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Solutions Ltd.',
      period: '2020 - 2022',
      description: 'Developed responsive web applications using React and modern JavaScript. Collaborated with UX/UI designers to create pixel-perfect user interfaces.'
    },
    {
      title: 'Junior Web Developer',
      company: 'Creative Agency',
      period: '2019 - 2020',
      description: 'Started my career building websites for small businesses and learning modern web development technologies and best practices.'
    }
  ]

  return (
    <section id="experience" className="py-20 bg-slate-800/50">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">{t('experience.title')}</h2>
          <p className="section-subtitle">{t('experience.subtitle')}</p>
        </motion.div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <motion.div 
            className="timeline-line md:block hidden"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            style={{ transformOrigin: 'top' }}
          ></motion.div>
          
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              className="relative mb-12 md:mb-16"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Timeline Dot */}
              <div className="timeline-dot hidden md:block"></div>
              
              <motion.div
                className={`card ${
                  index % 2 === 0 
                    ? 'md:mr-1/2 md:pr-8 md:text-right' 
                    : 'md:ml-1/2 md:pl-8 md:text-left'
                }`}
                whileHover={{ y: -8, scale: 1.03, rotateY: index % 2 === 0 ? -5 : 5 }}
                transition={{ duration: 0.3, type: "spring" }}
              >
                <h3 className="text-xl md:text-2xl font-bold text-slate-200 mb-2">
                  {experience.title}
                </h3>
                <h4 className="text-lg text-indigo-500 mb-2">
                  {experience.company}
                </h4>
                <span className="inline-block text-sm text-slate-400 mb-4 px-3 py-1 bg-indigo-500/10 rounded-full">
                  {experience.period}
                </span>
                <p className="text-slate-300 leading-relaxed">
                  {experience.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience