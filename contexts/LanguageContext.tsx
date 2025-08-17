'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'th'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// Translation data
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.contact': 'Contact',

    // Hero Section
    'hero.roles.developer': 'Software Developer',
    'hero.roles.qa': 'QA Engineer',
    'hero.roles.data': 'Data Analyst',
    'hero.roles.automation': 'Automation Expert',
    'hero.description': 'Passionate about crafting quality software solutions. Leveraging my QA background and data experience to build better, more reliable applications. Forever curious about emerging technologies.',
    'hero.getInTouch': 'Get In Touch',
    'hero.downloadCV': 'Download CV',

    // About Section
    'about.title': 'About Me',
    'about.subtitle': 'Get to know me better',
    'about.paragraph1': "I'm a passionate Software Developer with a diverse background spanning QA testing, data analytics, and full-stack development. My unique journey has given me a comprehensive understanding of the software development lifecycle, from ensuring quality assurance to building robust applications.",
    'about.paragraph2': "What drives me most is my insatiable curiosity for emerging technologies. I'm constantly exploring and experimenting with AI tools, automation solutions, and cutting-edge development frameworks. Whether it's integrating AI into workflows, discovering new automation tools, or diving deep into the latest tech trends, I find myself energized by the endless possibilities that technology offers.",
    'about.paragraph3': "My experience in QA has instilled in me a quality-first mindset, while my data background helps me make informed, data-driven decisions in development. This combination, paired with my love for continuous learning, allows me to approach problems from multiple angles and deliver solutions that are both innovative and reliable. I believe that the best developers are perpetual students, and I embrace every opportunity to learn something new in this rapidly evolving tech landscape.",

    // Skills Section
    'skills.title': 'Technical Skills',
    'skills.subtitle': 'My technical expertise and proficiency',

    // Experience Section
    'experience.title': 'Experience',
    'experience.subtitle': 'My professional journey',

    // Education Section
    'education.title': 'Education',
    'education.subtitle': 'My academic background',

    // Contact Section
    'contact.title': 'Get In Touch',
    'contact.subtitle': "Let's work together",
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send Message',
    'contact.form.sending': 'Sending...',
    'contact.success': "Thank you for your message! I'll get back to you soon.",
    'contact.error': 'Sorry, there was an error sending your message. Please try again.',

    // Footer
    'footer.description': 'Software Developer passionate about creating amazing digital experiences.',
    'footer.rights': 'All rights reserved.',

    // Floating Actions
    'actions.lightMode': 'Light Mode',
    'actions.darkMode': 'Dark Mode',
    'actions.playMusic': 'Play Music',
    'actions.pauseMusic': 'Pause Music',
    'actions.celebrate': 'Celebrate!',
    'actions.share': 'Share',
  },
  th: {
    // Navigation
    'nav.home': 'หน้าแรก',
    'nav.about': 'เกี่ยวกับ',
    'nav.skills': 'ทักษะ',
    'nav.experience': 'ประสบการณ์',
    'nav.education': 'การศึกษา',
    'nav.contact': 'ติดต่อ',

    // Hero Section
    'hero.roles.developer': 'นักพัฒนาซอฟต์แวร์',
    'hero.roles.qa': 'วิศวกร QA',
    'hero.roles.data': 'นักวิเคราะห์ข้อมูล',
    'hero.roles.automation': 'ผู้เชี่ยวชาญระบบอัตโนมัติ',
    'hero.description': 'มีความหลงใหลในการสร้างโซลูชันซอฟต์แวร์คุณภาพสูง โดยใช้ประสบการณ์ด้าน QA และข้อมูลเพื่อสร้างแอปพลิเคชันที่ดีขึ้นและเชื่อถือได้มากขึ้น อยากรู้อยากเห็นเทคโนโลยีใหม่ๆ ตลอดเวลา',
    'hero.getInTouch': 'ติดต่อเรา',
    'hero.downloadCV': 'ดาวน์โหลด CV',

    // About Section
    'about.title': 'เกี่ยวกับฉัน',
    'about.subtitle': 'ทำความรู้จักฉันให้มากขึ้น',
    'about.paragraph1': 'ฉันเป็นนักพัฒนาซอฟต์แวร์ที่มีความหลงใหลและมีประสบการณ์หลากหลายครอบคลุมการทดสอบ QA, การวิเคราะห์ข้อมูล และการพัฒนาแบบ full-stack การเดินทางที่ไม่เหมือนใครของฉันทำให้ฉันเข้าใจวงจรการพัฒนาซอฟต์แวร์อย่างครอบคลุม ตั้งแต่การประกันคุณภาพไปจนถึงการสร้างแอปพลิเคชันที่แข็งแกร่ง',
    'about.paragraph2': 'สิ่งที่ขับเคลื่อนฉันมากที่สุดคือความอยากรู้อยากเห็นในเทคโนโลยีใหม่ๆ ที่ไม่มีที่สิ้นสุด ฉันสำรวจและทดลองกับเครื่องมือ AI, โซลูชันระบบอัตโนมัติ และกรอบการพัฒนาที่ล้ำสมัยอยู่ตลอดเวลา ไม่ว่าจะเป็นการรวม AI เข้ากับเวิร์กโฟลว์, การค้นพบเครื่องมือระบบอัตโนมัติใหม่ๆ หรือการศึกษาเทรนด์เทคโนโลยีล่าสุดอย่างลึกซึ้ง ฉันรู้สึกมีพลังจากความเป็นไปได้ที่ไม่มีที่สิ้นสุดที่เทคโนโลยีมอบให้',
    'about.paragraph3': 'ประสบการณ์ของฉันในด้าน QA ได้ปลูกฝังแนวคิดคุณภาพเป็นอันดับแรกในตัวฉัน ในขณะที่ประสบการณ์ด้านข้อมูลช่วยให้ฉันตัดสินใจในการพัฒนาบนพื้นฐานข้อมูลอย่างมีข้อมูล การผสมผสานนี้ ร่วมกับความรักในการเรียนรู้อย่างต่อเนื่อง ทำให้ฉันสามารถเข้าหาปัญหาจากหลายมุมมองและส่งมอบโซลูชันที่ทั้งนวัตกรรมและเชื่อถือได้ ฉันเชื่อว่านักพัฒนาที่ดีที่สุดคือนักเรียนตลอดชีวิต และฉันยอมรับทุกโอกาสในการเรียนรู้สิ่งใหม่ๆ ในภูมิทัศน์เทคโนโลยีที่เปลี่ยนแปลงอย่างรวดเร็วนี้',

    // Skills Section
    'skills.title': 'ทักษะด้านเทคนิค',
    'skills.subtitle': 'ความเชี่ยวชาญและความสามารถทางเทคนิคของฉัน',

    // Experience Section
    'experience.title': 'ประสบการณ์',
    'experience.subtitle': 'เส้นทางการทำงานของฉัน',

    // Education Section
    'education.title': 'การศึกษา',
    'education.subtitle': 'ประวัติการศึกษาของฉัน',

    // Contact Section
    'contact.title': 'ติดต่อเรา',
    'contact.subtitle': 'มาทำงานร่วมกัน',
    'contact.form.name': 'ชื่อ',
    'contact.form.email': 'อีเมล',
    'contact.form.subject': 'หัวข้อ',
    'contact.form.message': 'ข้อความ',
    'contact.form.send': 'ส่งข้อความ',
    'contact.form.sending': 'กำลังส่ง...',
    'contact.success': 'ขอบคุณสำหรับข้อความของคุณ! ฉันจะกลับมาหาคุณเร็วๆ นี้',
    'contact.error': 'ขออภัย เกิดข้อผิดพลาดในการส่งข้อความของคุณ กรุณาลองอีกครั้ง',

    // Footer
    'footer.description': 'นักพัฒนาซอฟต์แวร์ที่หลงใหลในการสร้างประสบการณ์ดิจิทัลที่น่าทึ่ง',
    'footer.rights': 'สงวนสิทธิ์ทั้งหมด',

    // Floating Actions
    'actions.lightMode': 'โหมดสว่าง',
    'actions.darkMode': 'โหมดมืด',
    'actions.playMusic': 'เล่นเพลง',
    'actions.pauseMusic': 'หยุดเพลง',
    'actions.celebrate': 'ฉลอง!',
    'actions.share': 'แชร์',
  }
}

interface LanguageProviderProps {
  children: React.ReactNode
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'th')) {
      setLanguageState(savedLanguage)
    } else {
      // Check browser language
      const browserLang = navigator.language.toLowerCase()
      if (browserLang.startsWith('th')) {
        setLanguageState('th')
      }
    }
  }, [])

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('language', language)
    
    // Update document lang attribute
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  const t = (key: string): string => {
    const translation = translations[language]?.[key as keyof typeof translations['en']]
    return translation || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}