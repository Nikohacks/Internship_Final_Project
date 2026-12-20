import { motion } from 'framer-motion'
import { Target, Users, Zap, Globe, Code2, Server, Building2, TrendingUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import securityLogGif from '../assets/security-log-essentials.gif'
import xdrGif from '../assets/xdr-explained.gif'
import cyberToolsGif from '../assets/cybersecurity-tools.gif'

export default function AboutPage() {
  const { isDark } = useTheme()

  const stats = [
    { label: 'Active Users', value: '10K+', icon: Users, color: 'from-green-400 to-green-500' },
    { label: 'Threats Detected', value: '1M+', icon: TrendingUp, color: 'from-green-400 to-green-500' },
    { label: 'Response Time', value: '<1s', icon: Zap, color: 'from-green-400 to-green-500' },
    { label: 'Global Coverage', value: '50+', icon: Globe, color: 'from-green-400 to-green-500' },
  ]

  const timeline = [
    { year: '2026', title: 'Project Inception', description: 'Sentinel SOC launched as ambitious internship project' },
    { year: '2026', title: 'Architecture Design', description: 'Scalable microservices architecture established' },
    { year: '2026', title: 'Development', description: 'Full platform development and integration' },
    { year: '2027', title: 'Production Ready', description: 'Successfully deployed to production' },
  ]

  const teamMembers = [
    {
      name: 'Eyuel Mazengia',
      role: 'Frontend Engineer & Technical Lead',
      icon: Code2,
      description: 'Led frontend architecture and team coordination',
      color: 'from-green-400 to-green-500'
    },
    {
      name: 'Nikodimos Hunegn',
      role: 'Backend Engineer & Agent Pipeline',
      icon: Server,
      description: 'Developed backend and real-time processing',
      color: 'from-green-400 to-green-500'
    },
    {
      name: 'Dawit Mandefro',
      role: 'System Architect',
      icon: Building2,
      description: 'Designed scalable system architecture',
      color: 'from-green-400 to-green-500'
    },
  ]

  return (
    <div className={`flex flex-col min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Hero */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/30' : 'bg-blue-50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>About Sentinel SOC</h1>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Next-generation security operations platform built by talented engineers during an internship, bringing enterprise-grade capabilities to organizations worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center group"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} p-3 mx-auto mb-4 shadow-lg transition-all ${isDark ? 'group-hover:shadow-green-500/50' : 'group-hover:shadow-blue-400/50'}`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <div className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{stat.value}</div>
                  <div className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/20' : 'bg-blue-50'}`}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`${isDark ? 'bg-green-900/30 border-green-700/50 shadow-lg shadow-green-900/30' : 'bg-white border-blue-200 shadow-lg'} rounded-2xl shadow-xl p-12 border`}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-lg bg-gradient-to-br from-green-500 to-green-600 shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Our Mission</h2>
            </div>
            <div className={`space-y-4 text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <p>Democratize enterprise-grade security operations for organizations of all sizes.</p>
              <p>Provide security teams with powerful, intuitive tools for real-time threat detection, analysis, and response.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GIF Cards - Images perfectly aligned with card */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Security Fundamentals</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Core concepts behind effective security monitoring</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { gif: securityLogGif, title: 'Security Log Essentials', desc: 'Collect comprehensive context from endpoint, server, and identity logs' },
              { gif: xdrGif, title: 'Extended Detection & Response', desc: 'Correlate signals from endpoints, email, and cloud for unified threat detection' },
              { gif: cyberToolsGif, title: 'Cybersecurity Tools', desc: 'Detection, protection, and investigation—choose tools by purpose' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex flex-col rounded-2xl shadow-lg overflow-hidden transition-all group ${
                  isDark
                    ? 'bg-green-950/30 border border-green-700/50 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/30'
                    : 'bg-white border border-blue-200 hover:border-blue-400 hover:shadow-lg'
                }`}
              >
                {/* Image Container - Full height with perfect fit */}
                <div className="w-full h-56 overflow-hidden bg-gray-200 dark:bg-gray-800">
                  <img
                    src={item.gif}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                {/* Content */}
                <div className={`p-6 flex-grow flex flex-col justify-between ${isDark ? 'bg-black' : 'bg-white'}`}>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline - Animated */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-green-950/20' : 'bg-blue-50'}`}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Our Journey</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>2026 Internship Project Timeline</p>
          </motion.div>

          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="flex gap-8 items-start relative"
              >
                {/* Timeline Line */}
                {idx !== timeline.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: '120px' }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 + 0.3, duration: 0.8 }}
                    className={`absolute left-10 top-20 w-1 ${isDark ? 'bg-green-500' : 'bg-blue-400'}`}
                  />
                )}

                {/* Timeline Circle */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.5 }}
                  className="flex-shrink-0 relative z-10"
                >
                  <div className={`flex items-center justify-center h-20 w-20 rounded-full ${isDark ? 'bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/50' : 'bg-gradient-to-br from-blue-400 to-blue-500 shadow-lg'} text-white font-bold text-lg`}>
                    {item.year}
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 + 0.1, duration: 0.5 }}
                  className="flex-1 pt-2"
                >
                  <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                  <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`py-32 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Core Team</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Talented engineers behind Sentinel SOC</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => {
              const Icon = member.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-2xl shadow-lg overflow-hidden transition-all group ${
                    isDark
                      ? 'bg-green-950/30 border border-green-700/50 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/30'
                      : 'bg-white border border-blue-200 hover:border-blue-400 hover:shadow-lg'
                  }`}
                >
                  <div className={`h-32 bg-gradient-to-br ${member.color}`} />
                  <div className="px-8 py-8 -mt-12 relative z-10">
                    <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-6 shadow-lg ${isDark ? 'shadow-green-500/50' : ''}`}>
                      <Icon className="w-12 h-12 text-white" />
                    </div>
                    <h3 className={`text-2xl font-bold mb-1 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>{member.name}</h3>
                    <p className={`${isDark ? 'text-green-400' : 'text-blue-600'} font-semibold mb-4 text-center text-sm`}>{member.role}</p>
                    <p className={`text-center text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{member.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
