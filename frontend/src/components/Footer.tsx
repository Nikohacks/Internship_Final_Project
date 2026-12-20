import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Footer: React.FC = () => {
  const { isDark } = useTheme()
  const { language } = useLanguage()

  const footerLinks = [
    { path: '/terms', label: language === 'en' ? 'Terms' : 'ውሎች' },
    { path: '/privacy', label: language === 'en' ? 'Privacy' : 'ሚስጢር' },
    { path: '/security', label: language === 'en' ? 'Security' : 'ደህንነት' },
  ]

  return (
    <footer className={`${isDark ? 'bg-black border-green-700/50' : 'bg-white border-blue-200'} border-t`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/50">
                <span className="text-white font-bold">S</span>
              </div>
              <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Sentinel SOC</span>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
              Professional Security Operations Center platform for modern enterprises.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}>
                  Features
                </Link>
              </li>
              <li>
                <Link to="/pricing" className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}>
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}>
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Legal</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Contact</h3>
            <ul className="space-y-2">
              <li className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
                support@sentinelsoc.com
              </li>
              <li className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
                +1 (555) 123-4567
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={`border-t ${isDark ? 'border-green-700/50' : 'border-blue-200'} pt-8 flex flex-col sm:flex-row justify-between items-center`}>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
            © {new Date().getFullYear()} Sentinel SOC. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}>
              Twitter
            </a>
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}>
              LinkedIn
            </a>
            <a href="#" className={`text-sm transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-700 hover:text-blue-600'}`}>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
