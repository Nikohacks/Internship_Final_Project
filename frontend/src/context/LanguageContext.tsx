import { createContext, useContext, useState, type ReactNode } from 'react'

type Language = 'en' | 'am'

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.pricing': 'Pricing',
    'nav.getStarted': 'Get Started',
    'nav.signIn': 'Sign In',
    
    // Hero Page
    'hero.title': 'Sentinel SOC',
    'hero.subtitle': 'Security Operations Platform',
    'hero.description': 'Advanced threat detection and incident response platform designed for modern security operations teams. Monitor, analyze, and respond to security threats in real-time.',
    'hero.learnMore': 'Learn More',
    
    // Dashboard
    'dashboard.overview': 'Overview',
    'dashboard.alerts': 'Alerts',
    'dashboard.logs': 'Logs',
    'dashboard.analytics': 'Analytics',
    'dashboard.settings': 'Settings',
    'dashboard.profile': 'My Profile',
    'dashboard.adminPanel': 'Admin Panel',
    'dashboard.signOut': 'Sign Out',
    
    // Pricing
    'pricing.title': 'Simple, Transparent Pricing',
    'pricing.subtitle': 'Choose the perfect plan for your organization',
    'pricing.monthly': 'Monthly',
    'pricing.annually': 'Annually',
    'pricing.getStarted': 'Get Started',
    'pricing.contactUs': 'Contact Us',
    'pricing.perMonth': '/month',
    'pricing.perYear': '/year',
    
    // Footer
    'footer.rights': 'All rights reserved.',
  },
  am: {
    // Navigation (Amharic)
    'nav.about': 'ስለ እኛ',
    'nav.pricing': 'ዋጋ',
    'nav.getStarted': 'ጀምር',
    'nav.signIn': 'ግባ',
    
    // Hero Page
    'hero.title': 'ሰንቲኔል SOC',
    'hero.subtitle': 'የደህንነት ስራዎች መድረክ',
    'hero.description': 'ለዘመናዊ የደህንነት ስራዎች ቡድኖች የተነደፈ የላቀ ስጋት ማወቂያ እና ምላሽ መድረክ። የደህንነት ስጋቶችን በእውነተኛ ጊዜ ይከታተሉ፣ ይተንትኑ እና ምላሽ ይስጡ።',
    'hero.learnMore': 'ተጨማሪ ይወቁ',
    
    // Dashboard
    'dashboard.overview': 'አጠቃላይ እይታ',
    'dashboard.alerts': 'ማስጠንቀቂያዎች',
    'dashboard.logs': 'ምዝገባዎች',
    'dashboard.analytics': 'ትንታኔዎች',
    'dashboard.settings': 'ቅንብሮች',
    'dashboard.profile': 'የእኔ መገለጫ',
    'dashboard.adminPanel': 'የአስተዳዳሪ ፓነል',
    'dashboard.signOut': 'ውጣ',
    
    // Pricing
    'pricing.title': 'ቀላል፣ ግልጽ ዋጋ',
    'pricing.subtitle': 'ለድርጅትዎ ፍጹም እቅድ ይምረጡ',
    'pricing.monthly': 'ወርሃዊ',
    'pricing.annually': 'አመታዊ',
    'pricing.getStarted': 'ጀምር',
    'pricing.contactUs': 'ያግኙን',
    'pricing.perMonth': '/ወር',
    'pricing.perYear': '/አመት',
    
    // Footer
    'footer.rights': 'ሁሉም መብቶች የተጠበቁ ናቸው።',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('sentinel-language')
    return (stored === 'en' || stored === 'am') ? stored : 'en'
  })

  const toggleLanguage = () => {
    setLanguage(prev => {
      const newLang: Language = prev === 'en' ? 'am' : 'en'
      localStorage.setItem('sentinel-language', newLang)
      return newLang
    })
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
