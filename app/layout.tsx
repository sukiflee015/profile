import type { Metadata, Viewport } from 'next'
import { Inter, Poppins, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  title: {
    default: 'Sukiflee Dolohchetae - Software Developer & QA Engineer',
    template: '%s | Sukiflee Dolohchetae'
  },
  description: 'Experienced Software Developer specializing in React, Next.js, Python, and automation. Expert in QA testing, Apache Airflow, and data analytics. Available for freelance projects in Bangkok, Thailand.',
  keywords: [
    'Software Developer Bangkok',
    'React Developer Thailand', 
    'Next.js Developer',
    'QA Engineer Bangkok',
    'Python Developer',
    'Apache Airflow Expert',
    'Test Automation',
    'UiPath RPA Developer',
    'BigQuery Analytics',
    'Cypress Testing',
    'Selenium Automation',
    'Frontend Developer',
    'Backend Developer',
    'Freelance Developer Thailand'
  ],
  authors: [{ name: 'Sukiflee Dolohchetae', url: 'https://sukiflee-portfolio.com' }],
  creator: 'Sukiflee Dolohchetae',
  publisher: 'Sukiflee Dolohchetae',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sukiflee-portfolio.com',
    title: 'Sukiflee Dolohchetae - Software Developer & QA Engineer',
    description: 'Experienced Software Developer specializing in React, Next.js, Python, and automation. Expert in QA testing, Apache Airflow, and data analytics.',
    siteName: 'Sukiflee Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sukiflee Dolohchetae - Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sukiflee Dolohchetae - Software Developer & QA Engineer',
    description: 'Experienced Software Developer specializing in React, Next.js, Python, and automation.',
    images: ['/og-image.jpg'],
    creator: '@sukiflee',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://sukiflee-portfolio.com',
    languages: {
      'en-US': 'https://sukiflee-portfolio.com',
      'th-TH': 'https://sukiflee-portfolio.com/th',
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Sukiflee Dolohchetae",
              "jobTitle": "Software Developer",
              "description": "Experienced Software Developer specializing in React, Next.js, Python, and automation",
              "url": "https://sukiflee-portfolio.com",
              "email": "Sukiflee15@gmail.com",
              "telephone": "+66828286921",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "454/26 Petchaburi 7 Alley, Petchaburi Road",
                "addressLocality": "Thung Phaya Thai",
                "addressRegion": "Ratchathewi",
                "postalCode": "10400",
                "addressCountry": "Thailand"
              },
              "sameAs": [
                "https://github.com/sukiflee",
                "https://linkedin.com/in/sukiflee",
                "https://twitter.com/sukiflee"
              ],
              "knowsAbout": [
                "JavaScript",
                "React",
                "Next.js",
                "Python",
                "Apache Airflow",
                "Quality Assurance",
                "Test Automation",
                "UiPath",
                "BigQuery",
                "Cypress",
                "Selenium"
              ],
              "alumniOf": {
                "@type": "EducationalOrganization",
                "name": "University of Technology"
              },
              "worksFor": {
                "@type": "Organization",
                "name": "Freelance"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable} ${poppins.className}`}>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}