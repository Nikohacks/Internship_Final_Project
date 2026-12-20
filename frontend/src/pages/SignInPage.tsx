import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

export default function SignInPage() {
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const { language } = useLanguage()
  const { login } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))

    if (login(username, password)) {
      navigate('/dashboard')
    } else {
      setError(language === 'en' 
        ? 'Invalid username or password' 
        : 'ተጠቃሚ ስም ወይም ይለፈቅ ትክክል አይደለም')
      setPassword('')
    }
    setIsLoading(false)
  }

  const demoAccounts = [
    {
      title: language === 'en' ? 'Admin Account' : 'ሥራ አስኪያጅ 계정',
      username: 'admin',
      password: 'admin123',
    },
    {
      title: language === 'en' ? 'User Account' : 'ተጠቃሚ 계정',
      username: 'user',
      password: 'user123',
    },
  ]

  return (
    <div className={`flex flex-col min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      <section className={`flex-grow flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/20' : 'bg-blue-50'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center justify-center space-x-3 mb-6"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className={`font-bold text-2xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Sentinel SOC
              </span>
            </motion.div>

            <h1 className={`text-3xl md:text-4xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Sign In' : 'ግቤት'}
            </h1>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'en'
                ? 'Access your security operations dashboard'
                : 'ደህንነት ስራ ዳሽቦርድዎን ይክሰሱ'}
            </p>
          </div>

          {/* Sign In Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className={`space-y-6 p-8 rounded-2xl border ${
              isDark
                ? 'bg-green-950/30 border-green-700/50'
                : 'bg-white border-blue-200 shadow-lg'
            }`}
          >
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center gap-3 p-4 rounded-lg ${
                  isDark
                    ? 'bg-red-900/30 border border-red-700/50 text-red-300'
                    : 'bg-red-50 border border-red-200 text-red-700'
                }`}
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{error}</span>
              </motion.div>
            )}

            {/* Username Field */}
            <div>
              <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'en' ? 'Username' : 'ተጠቃሚ ስም'}
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-3.5 w-5 h-5 ${isDark ? 'text-green-400' : 'text-blue-600'}`} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  disabled={isLoading}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all ${
                    isDark
                      ? 'bg-black border-green-600/50 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                      : 'bg-white border-blue-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                  }`}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'en' ? 'Password' : 'ይለፈቅ'}
              </label>
              <div className="relative">
                <Lock className={`absolute left-3 top-3.5 w-5 h-5 ${isDark ? 'text-green-400' : 'text-blue-600'}`} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={isLoading}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all ${
                    isDark
                      ? 'bg-black border-green-600/50 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                      : 'bg-white border-blue-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                  }`}
                />
              </div>
            </div>

            {/* Sign In Button */}
            <motion.button
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              type="submit"
              disabled={isLoading}
              className={`w-full px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:shadow-green-500/50 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {language === 'en' ? 'Signing in...' : 'በመግባት ላይ...'}
                </>
              ) : (
                <>
                  {language === 'en' ? 'Sign In' : 'ግቤት'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Demo Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className={`mt-8 p-6 rounded-2xl border ${
              isDark
                ? 'bg-green-900/20 border-green-700/50'
                : 'bg-blue-50 border-blue-200'
            }`}
          >
            <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Demo Credentials' : 'ተሞክሮ ማረጋገጫ'}
            </h3>
            <div className="space-y-3">
              {demoAccounts.map((account, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setUsername(account.username)
                    setPassword(account.password)
                  }}
                  className={`w-full p-3 rounded-lg border transition-all text-left text-sm ${
                    isDark
                      ? 'border-green-600/30 hover:border-green-500 hover:bg-green-900/30 text-gray-300'
                      : 'border-blue-300 hover:border-blue-500 hover:bg-blue-100 text-gray-700'
                  }`}
                >
                  <div className="font-medium">{account.title}</div>
                  <div className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {account.username} / {account.password}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 text-center"
          >
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'en' ? 'New to Sentinel SOC?' : 'ወደ Sentinel SOC አዲስ?'}{' '}
              <button
                onClick={() => navigate('/')}
                className={`font-semibold transition-colors ${
                  isDark ? 'text-green-400 hover:text-green-300' : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                {language === 'en' ? 'Learn more' : 'ተጨማሪ ይወቁ'}
              </button>
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
