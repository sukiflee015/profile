'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const Skills = () => {
  const { t } = useLanguage()
  const skillCategories = [
    {
      title: 'Frontend Technologies',
      skills: [
        { name: 'React', icon: 'fab fa-react' },
        { name: 'Next.js', icon: 'fas fa-code' },
        { name: 'TypeScript', icon: 'fab fa-js' },
        { name: 'JavaScript', icon: 'fab fa-js-square' },
        { name: 'HTML5', icon: 'fab fa-html5' },
        { name: 'CSS3', icon: 'fab fa-css3-alt' },
        { name: 'Tailwind CSS', icon: 'fas fa-paint-brush' }
      ],
      icon: 'fas fa-code'
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'Node.js', icon: 'fab fa-node-js' },
        { name: 'Python', icon: 'fab fa-python' },
        { name: 'SQL', icon: 'fas fa-database' },
        { name: 'PostgreSQL', icon: 'fas fa-server' },
        { name: 'BigQuery', icon: 'fab fa-google' },
        { name: 'Apache Airflow', icon: 'fas fa-wind' },
        { name: 'REST APIs', icon: 'fas fa-plug' }
      ],
      icon: 'fas fa-server'
    },
    {
      title: 'Tools & Frameworks',
      skills: [
        { name: 'Git', icon: 'fab fa-git-alt' },
        { name: 'GitHub', icon: 'fab fa-github' },
        { name: 'VS Code', icon: 'fas fa-code' },
        { name: 'Docker', icon: 'fab fa-docker' },
        { name: 'NPM', icon: 'fab fa-npm' }
      ],
      icon: 'fas fa-tools'
    },
    {
      title: 'Automation & Testing',
      skills: [
        { name: 'UiPath', icon: 'fas fa-robot' },
        { name: 'Power Automate', icon: 'fab fa-microsoft' },
        { name: 'K6 Load Testing', icon: 'fas fa-tachometer-alt' },
        { name: 'Selenium', icon: 'fas fa-vial' },
        { name: 'Cypress', icon: 'fas fa-check-circle' }
      ],
      icon: 'fas fa-cogs'
    },
  ]

  return (
    <section id="skills" className="py-20 bg-slate-800/50">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">{t('skills.title')}</h2>
          <p className="section-subtitle">{t('skills.subtitle')}</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="text-3xl text-indigo-500 mr-4">
                  <i className={category.icon}></i>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-200">
                  {category.title}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-2xl text-indigo-400">
                      <i className={skill.icon}></i>
                    </div>
                    <span className="text-slate-300 font-medium text-sm">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-400 max-w-2xl mx-auto">
            I'm always learning and expanding my skill set. Currently exploring AI/ML integration, 
            cloud technologies, and modern development practices to stay at the forefront of technology.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills