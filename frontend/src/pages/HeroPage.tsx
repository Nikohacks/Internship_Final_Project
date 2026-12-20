import { motion } from 'framer-motion'
import { Zap, Activity, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import cyberHeroGif from '../assets/cyber-hero.gif'

export default function HeroPage() {
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const { isDark } = useTheme()

  const features = [
    {
      icon: Zap,
      title: 'Real-Time Detection',
      description: 'Instant threat identification across your entire infrastructure',
      color: 'from-green-400 to-green-500'
    },
    {
      icon: Activity,
      title: 'Live Monitoring',
      description: 'Continuous security event tracking with real-time alerts',
      color: 'from-green-400 to-green-500'
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Deep insights into security incidents and threat patterns',
      color: 'from-green-400 to-green-500'
    },
    {
      icon: CheckCircle,
      title: 'Complete Visibility',
      description: 'Full transparency across all security operations',
      color: 'from-green-400 to-green-500'
    },
  ]

  return (
    <div className={`flex flex-col min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Hero Section with Background Image - Only for first section */}
      <div className="relative min-h-[110vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image - Only in hero section */}
        <div className="absolute inset-0 z-0">
          <img 
            src={cyberHeroGif} 
            alt="Cyber security background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/75 to-black/80 z-5" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-green-500/20 border border-green-400/50 backdrop-blur-sm"
            >
              <Zap className="w-5 h-5 text-green-400" />
              <span className="text-sm font-semibold text-green-100">Next-Generation Security Platform</span>
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
                Enterprise-Grade
                <br />
                <span className="bg-gradient-to-r from-green-400 via-green-400 to-green-500 bg-clip-text text-transparent">Security Operations</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                Real-time threat detection, automated incident response, and comprehensive security analytics in one unified platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signin')}
                className="px-10 py-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold text-lg shadow-lg hover:shadow-2xl transition-all hover:shadow-green-500/50"
              >
                {t('nav.getStarted')} <ArrowRight className="w-5 h-5 inline ml-2" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/about')}
                className="px-10 py-4 rounded-lg bg-transparent border-2 border-white/40 hover:border-white/70 text-white font-semibold text-lg transition-all backdrop-blur-sm"
              >
                {t('hero.learnMore')}
              </motion.button>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-12"
            >
              <div className="bg-green-500/10 backdrop-blur-md rounded-lg p-4 border border-green-400/20">
                <div className="text-2xl font-bold text-green-400">99.9%</div>
                <div className="text-sm text-gray-300">Uptime</div>
              </div>
              <div className="bg-green-500/10 backdrop-blur-md rounded-lg p-4 border border-green-400/20">
                <div className="text-2xl font-bold text-green-400">&lt;1s</div>
                <div className="text-sm text-gray-300">Response</div>
              </div>
              <div className="bg-green-500/10 backdrop-blur-md rounded-lg p-4 border border-green-400/20">
                <div className="text-2xl font-bold text-green-400">24/7</div>
                <div className="text-sm text-gray-300">Monitoring</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features Section - Clean background */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className={`text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Powerful Features
            </h2>
            <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Everything you need for modern security operations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className={`rounded-xl p-8 border transition-all group ${
                    isDark
                      ? 'bg-green-950/30 border-green-700/50 hover:border-green-500 hover:bg-green-950/50 hover:shadow-lg hover:shadow-green-500/20'
                      : 'bg-blue-50 border-blue-200 hover:border-blue-400 hover:bg-blue-100 hover:shadow-lg'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.color} p-3 mb-4 shadow-lg group-hover:shadow-xl transition-all ${isDark ? 'shadow-green-500/50 group-hover:shadow-green-500/70' : 'shadow-blue-400/50 group-hover:shadow-blue-400/70'}`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/20' : 'bg-blue-50'}`}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`${isDark ? 'bg-gradient-to-br from-green-900/40 to-green-800/30 border-green-600/50' : 'bg-gradient-to-br from-blue-100 to-blue-200 border-blue-300'} backdrop-blur-md rounded-2xl p-12 border text-center`}
          >
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Ready to Secure Your Infrastructure?</h2>
            <p className={`text-lg mb-8 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Join organizations worldwide that trust Sentinel SOC.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/signin')}
              className="px-10 py-4 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold text-lg shadow-xl hover:shadow-2xl hover:shadow-green-500/50 transition-all"
            >
              Get Started Free
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
