import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { Shield, Lock, Eye, AlertCircle, CheckCircle, Server } from 'lucide-react'

interface SecurityFeature {
  icon: React.ReactNode
  title: string
  description: string
}

const SecurityPage: React.FC = () => {
  const { isDark } = useTheme()
  const { language } = useLanguage()

  const features: SecurityFeature[] = language === 'en' ? [
    {
      icon: <Lock size={32} />,
      title: 'End-to-End Encryption',
      description: 'All data transmitted between your device and our servers is encrypted using military-grade AES-256 encryption.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Multi-Factor Authentication',
      description: 'Protect your account with multi-factor authentication including TOTP, SMS, and hardware security keys.'
    },
    {
      icon: <Server size={32} />,
      title: 'Secure Infrastructure',
      description: 'Our infrastructure is hosted on enterprise-grade servers with redundancy and automatic failover capabilities.'
    },
    {
      icon: <Eye size={32} />,
      title: 'Continuous Monitoring',
      description: 'We employ 24/7 security monitoring, threat detection, and incident response capabilities.'
    },
    {
      icon: <AlertCircle size={32} />,
      title: 'Vulnerability Management',
      description: 'Regular security audits, penetration testing, and vulnerability scanning to identify and remediate threats.'
    },
    {
      icon: <CheckCircle size={32} />,
      title: 'Compliance Certifications',
      description: 'Sentinel SOC is compliant with ISO 27001, SOC 2 Type II, GDPR, and other industry standards.'
    }
  ] : [
    {
      icon: <Lock size={32} />,
      title: 'መጨረሻ ወደ መጨረሻ ምስጢር',
      description: 'ሁሉ ዳታ በመሳሪያ እና አገልግሎቶቻችን መካከል ተልኮ ወታሪ-ደረጃ AES-256 ምስጢር ተሸፍኗል።'
    },
    {
      icon: <Shield size={32} />,
      title: 'ብዙ-ምክንያት ማረጋገጫ',
      description: 'TOTP፣ SMS፣ እና ሃርድዌር ደህንነት ቁልፎች ጨምሮ ብዙ-ምክንያት ማረጋገጫ ያለ ሕሳብ ጠብቅ።'
    },
    {
      icon: <Server size={32} />,
      title: 'ደህንነተኛ አሰራር',
      description: 'ሰርፍ አሰራር በአጋር-ደረጃ አገልግሎቶች ላይ ተመስገናለ ወደ ድገም እና ራስ-ወደ-ፊት ችሎታ።'
    },
    {
      icon: <Eye size={32} />,
      title: 'ያልተወሰነ ግግታ',
      description: '24/7 ደህንነት ግግታ፣ ወረራ ፈልግ፣ እና ሩክ ምላሽ ችሎታ ተቀጥረዋል።'
    },
    {
      icon: <AlertCircle size={32} />,
      title: 'ሳቅ ችግር ቅደምታ',
      description: 'መደበኛ ደህንነት ርእስ፣ ወደ-ሕግ ፈልግ፣ እና ሳቅ ብስራ ሪህ ወደ ደህንነት እና ፍራ።'
    },
    {
      icon: <CheckCircle size={32} />,
      title: 'ምክንያት ሰርት',
      description: 'Sentinel SOC ISO 27001፣ SOC 2 ዓይነት II፣ GDPR፣ እና ሌሎች ምክንያት ደረጃ ተስተካክለ ነው።'
    }
  ]

  const certifications = language === 'en' ? [
    { name: 'ISO 27001', description: 'Information Security Management' },
    { name: 'SOC 2 Type II', description: 'Service Organization Control' },
    { name: 'GDPR', description: 'General Data Protection Regulation' },
    { name: 'HIPAA', description: 'Health Insurance Portability' },
    { name: 'PCI-DSS', description: 'Payment Card Industry Security' },
    { name: 'FedRAMP', description: 'Federal Risk and Authorization' }
  ] : [
    { name: 'ISO 27001', description: 'መረጃ ደህንነት ቅደምታ' },
    { name: 'SOC 2 Type II', description: 'አገልግሎት ደህንነት ቅደምታ' },
    { name: 'GDPR', description: 'ኢ-ቤት ደህንነት ብዙሩ' },
    { name: 'HIPAA', description: 'ጤና ደህንነት' },
    { name: 'PCI-DSS', description: 'ክሬዲት ደህንነት' },
    { name: 'FedRAMP', description: 'ፌዴራል ደህንነት' }
  ]

  return (
    <div className={`flex flex-col min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Header Section */}
      <div className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/30' : 'bg-blue-50'}`}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {language === 'en' ? 'Security' : 'ደህንነት'}
          </h1>
          <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {language === 'en'
              ? 'At Sentinel SOC, security is our top priority. We employ industry-leading practices to protect your data.'
              : 'በ Sentinel SOC ደህንነት ሰርፍ ሰርፍ ሰርፍ ሰርፍ ሰርፍ ሰርፍ ሰርፍ።'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          {/* Security Features */}
          <div className="mb-20">
            <h2 className={`text-4xl font-bold mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Security Features' : 'ደህንነት ተዓምታ'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-lg border ${
                    isDark
                      ? 'bg-green-950/30 border-green-700/50 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/30'
                      : 'bg-blue-50 border-blue-200 hover:border-blue-400 hover:shadow-lg'
                  } transition-all`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    isDark ? 'text-green-400' : 'text-blue-600'
                  }`}>
                    {feature.icon}
                  </div>
                  <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-20">
            <h2 className={`text-4xl font-bold mb-12 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Compliance & Certifications' : 'ምክንያት እና ሰርት'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-lg border ${
                    isDark
                      ? 'bg-green-950/30 border-green-700/50 hover:border-green-500'
                      : 'bg-blue-50 border-blue-200 hover:border-blue-400'
                  } transition-all`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className={`${isDark ? 'text-green-400' : 'text-green-600'}`} size={24} />
                    <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {cert.name}
                    </h3>
                  </div>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Security Practices */}
          <div className={`p-8 rounded-lg border ${isDark ? 'bg-green-950/30 border-green-700/50' : 'bg-blue-50 border-blue-200'}`}>
            <h2 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Security Best Practices' : 'ደህንነት ምርጥ ሥራ'}
            </h2>
            <ul className="space-y-4">
              {(language === 'en' ? [
                'Regular security audits and penetration testing',
                'Automatic security patching and updates',
                'Role-based access control (RBAC)',
                'Data encryption at rest and in transit',
                'Comprehensive audit logging and monitoring',
                'Incident response team available 24/7',
                'Secure API endpoints with rate limiting',
                'Regular backup and disaster recovery testing'
              ] : [
                'መደበኛ ደህንነት ርእስ እና ወደ-ሕግ ፈልግ',
                'ራስ-መጣሰሪ ደህንነት ውጣ-ወስጫ',
                'ሚና-ተመስገናለ ምስጢር',
                'ዳታ ምስጢር የተገናኘ እና ተልኮ',
                'ሳሙ ሪህ እና ግግታ',
                'ሩክ ምላሽ ሥራ 24/7 ተገኝ',
                'ደህንነተኛ API ወተወከለ ደረጃ',
                'መደበኛ ገምታ እና ሩክ ሪሪ ፈልግ'
              ]).map((practice, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className={`mt-1 flex-shrink-0 ${isDark ? 'text-green-400' : 'text-blue-600'}`} size={20} />
                  <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {practice}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className={`mt-16 p-8 rounded-lg border-l-4 ${isDark ? 'bg-green-900/20 border-green-600 border-b border-green-700/50 border-r border-green-700/50' : 'bg-blue-50 border-blue-600'}`}>
            <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-green-400' : 'text-blue-600'}`}>
              {language === 'en' ? '⚠️ Security Concerns?' : '⚠️ ደህንነት ሱሰኞ?'}
            </h3>
            <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {language === 'en'
                ? 'If you discover a security vulnerability, please email us at security@sentinelsoc.com. We appreciate your responsible disclosure.'
                : 'ደህንነት ሳቅ ተገኘ ሲያገናኙ ደግሞ security@sentinelsoc.com ለ ኢሜታ።'}
            </p>
            <a
              href="mailto:security@sentinelsoc.com"
              className={`inline-block px-6 py-3 rounded-lg font-semibold transition-all ${
                isDark
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-lg hover:shadow-green-500/50'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-lg hover:shadow-blue-500/50'
              }`}
            >
              {language === 'en' ? 'Report Security Issue' : 'ደህንነት ሳቅ ሪሪ'}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SecurityPage
