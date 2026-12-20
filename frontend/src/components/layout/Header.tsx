import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  RefreshCw, 
  AlertCircle,
  Menu,
  LogOut,
  Shield,
  Settings,
  User as UserIcon,
  ChevronDown
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

interface HeaderProps {
  error: string | null
  onRetry: () => void
  user?: { username: string; role: string } | null
  onLogout?: () => void
}

const viewTitles: Record<string, string> = {
  '/dashboard': 'Dashboard Overview',
  '/dashboard/alerts': 'Security Alerts',
  '/dashboard/logs': 'System Logs',
  '/dashboard/analytics': 'Analytics & Insights',
  '/dashboard/admin': 'Admin Dashboard',
  '/dashboard/settings': 'Settings',
  '/dashboard/profile': 'My Profile',
}

export default function Header({ 
  error, 
  onRetry, 
  user, 
  onLogout
}: HeaderProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const activeView = location.pathname
  const viewTitle = viewTitles[activeView] || 'Dashboard'

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-black/90 backdrop-blur-lg border-b border-blue-200 dark:border-green-700/50 shadow-lg dark:shadow-green-500/10">
      <div className="px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-green-500/20">
              <Menu className="w-5 h-5" />
            </button>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {viewTitle}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                {activeView === '/dashboard/admin' 
                  ? 'System administration and user management'
                  : activeView === '/dashboard/settings'
                  ? 'Manage your account settings and preferences'
                  : activeView === '/dashboard/profile'
                  ? 'View and edit your profile information'
                  : 'Real-time security monitoring and incident response'
                }
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20"
              >
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span className="text-sm text-red-600 dark:text-red-400">
                  Connection error
                </span>
                <button
                  onClick={onRetry}
                  className="ml-2 p-1 rounded hover:bg-red-500/20"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* User Menu Dropdown */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-100 dark:bg-green-900/30 hover:bg-blue-200 dark:hover:bg-green-900/50 transition-colors border border-blue-300 dark:border-green-700/50"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/50">
                    <span className="text-sm font-bold text-white">
                      {user.username[0].toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {user.username}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {user.role}
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-56 rounded-lg bg-white dark:bg-black shadow-xl dark:shadow-green-500/30 border border-blue-200 dark:border-green-700/50 overflow-hidden"
                    >
                      <div className="p-3 border-b border-blue-200 dark:border-green-700/50">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {user.username}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {user.username}@sentinel.local
                        </div>
                      </div>

                      <div className="py-2">
                        <button
                          onClick={() => {
                            navigate('/dashboard/profile')
                            setShowUserMenu(false)
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-white hover:bg-blue-100 dark:hover:bg-green-900/30 transition-colors"
                        >
                          <UserIcon className="w-4 h-4" />
                          {t('dashboard.profile')}
                        </button>

                        <button
                          onClick={() => {
                            navigate('/dashboard/settings')
                            setShowUserMenu(false)
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-white hover:bg-blue-100 dark:hover:bg-green-900/30 transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          {t('dashboard.settings')}
                        </button>

                        {user?.role === 'admin' && (
                          <button
                            onClick={() => {
                              navigate('/dashboard/admin')
                              setShowUserMenu(false)
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-white hover:bg-blue-100 dark:hover:bg-green-900/30 transition-colors"
                          >
                            <Shield className="w-4 h-4" />
                            {t('dashboard.adminPanel')}
                          </button>
                        )}
                      </div>

                      <div className="border-t border-blue-200 dark:border-green-700/50 py-2">
                        <button
                          onClick={() => {
                            onLogout?.()
                            setShowUserMenu(false)
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          {t('dashboard.signOut')}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

          </div>
        </div>
      </div>
    </header>
  )
}
