import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react'
import { formatNumber } from '../../lib/utils'

interface StatsCardProps {
  title: string
  value: number
  icon: LucideIcon
  trend?: { value: number; isPositive: boolean }
  variant?: 'default' | 'danger' | 'success' | 'warning'
  loading?: boolean
}

const variantStyles = {
  default: 'from-cyan-500 to-blue-600',
  danger: 'from-red-500 to-orange-600',
  success: 'from-green-500 to-emerald-600',
  warning: 'from-yellow-500 to-orange-500',
}

export default function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  variant = 'default',
  loading 
}: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-6 rounded-xl bg-white dark:bg-black shadow-lg dark:shadow-green-500/20 border border-blue-200 dark:border-green-700/50 overflow-hidden relative"
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg bg-gradient-to-br ${variantStyles[variant]} shadow-lg shadow-green-500/50`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          
          {trend && (
            <div className={`flex items-center gap-1 text-sm font-medium ${
              trend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {trend.isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>

        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
          {title}
        </h3>
        
        {loading ? (
          <div className="h-10 w-24 bg-blue-200 dark:bg-green-900/30 animate-pulse rounded" />
        ) : (
          <motion.p
            key={value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-gray-900 dark:text-white"
          >
            {formatNumber(value)}
          </motion.p>
        )}
      </div>

      {/* Decorative gradient */}
      <div className={`absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br ${variantStyles[variant]} opacity-5 dark:opacity-10 rounded-full blur-3xl`} />
    </motion.div>
  )
}
