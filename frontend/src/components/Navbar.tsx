import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const { language, toggleLanguage } = useLanguage()
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleDashboardClick = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault()
      navigate('/signin')
    }
  }

  const isActive = (path: string) => location.pathname === path

  const navLinks = [
    { path: '/', label: language === 'en' ? 'Home' : 'ቤት' },
    { path: '/about', label: language === 'en' ? 'About' : 'ስለ ኛ' },
    { path: '/pricing', label: language === 'en' ? 'Pricing' : 'ዋጋ' },
    { path: '/dashboard', label: language === 'en' ? 'Dashboard' : 'ዳሽቦርድ' },
  ]

  return (
    <nav className={`${isDark ? 'bg-black border-green-900/50' : 'bg-white border-blue-200'} border-b sticky top-0 z-50 backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className={`font-bold text-lg hidden sm:inline ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Sentinel SOC
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={link.path === '/dashboard' ? handleDashboardClick : undefined}
                className={`px-3 py-2 rounded-lg transition-all ${
                  isActive(link.path)
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                    : isDark
                    ? 'text-gray-300 hover:text-white hover:bg-green-900/30'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-blue-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all ${
                isDark
                  ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50'
                  : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`px-3 py-2 rounded-lg transition-all flex items-center space-x-1 font-medium ${
                isDark
                  ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50'
                  : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
              }`}
              title={language === 'en' ? 'Switch to Amharic' : 'Switch to English'}
            >
              <span className="text-sm">{language === 'en' ? 'En' : 'Am'}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg ${
                isDark ? 'bg-green-900/30 text-green-400' : 'bg-blue-100 text-blue-600'
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={`md:hidden pb-4 ${isDark ? 'border-t border-green-900/50' : 'border-t border-blue-200'}`}>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => {
                    setIsOpen(false)
                    if (link.path === '/dashboard') {
                      handleDashboardClick(e)
                    }
                  }}
                  className={`block px-3 py-2 rounded-lg transition-all ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-green-900/30'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-blue-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
