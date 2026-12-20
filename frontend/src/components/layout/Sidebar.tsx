import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  AlertTriangle, 
  FileText, 
  BarChart3,
  Shield
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

interface SidebarProps {
  firingCount: number
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle, path: '/dashboard/alerts' },
  { id: 'logs', label: 'Logs', icon: FileText, path: '/dashboard/logs' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/dashboard/analytics' },
]

export default function Sidebar({ firingCount }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-white dark:bg-black border-r border-blue-200 dark:border-green-700/50 shadow-xl dark:shadow-green-500/10">
      <div className="p-6 border-b border-blue-200 dark:border-green-700/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/50">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Sentinel</h1>
            <p className="text-xs text-gray-600 dark:text-gray-400">SOC Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          const showBadge = item.id === 'alerts' && firingCount > 0

          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(item.path)}
              className={`
                w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg
                transition-colors font-medium text-sm
                ${isActive 
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/50' 
                  : 'text-gray-700 dark:text-white hover:bg-blue-100 dark:hover:bg-green-900/30'
                }
              `}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
              {showBadge && (
                <span className="px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full shadow-lg dark:shadow-red-500/50">
                  {firingCount}
                </span>
              )}
            </motion.button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-blue-200 dark:border-green-700/50">
        <div className="text-xs text-gray-600 dark:text-gray-400">
          <p>v2.0.0</p>
          <p className="mt-1">© 2026 Sentinel SOC</p>
        </div>
      </div>
    </aside>
  )
}
