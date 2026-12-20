import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, RefreshCw } from 'lucide-react'
import AlertCard from '../cards/AlertCard'
import type { Alert, AlertFilters, Severity, AlertStatus } from '../../types'

interface AlertsViewProps {
  alerts: Alert[]
  filter: AlertFilters
  onFilterChange: (filter: AlertFilters) => void
  onRefresh: () => void
  loading: boolean
}

const severities: Severity[] = ['critical', 'high', 'medium', 'low']
const statuses: AlertStatus[] = ['firing', 'acknowledged', 'investigating', 'escalated', 'resolved', 'false_positive']

export default function AlertsView({ 
  alerts, 
  filter, 
  onFilterChange, 
  onRefresh,
  loading 
}: AlertsViewProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const filteredAlerts = alerts.filter(alert => {
    if (searchQuery && !alert.alert_name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white dark:bg-black rounded-xl shadow-lg border border-blue-200 dark:border-green-700/50 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder="Search alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-blue-300 dark:border-green-700/50 bg-white dark:bg-black text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-300 dark:border-green-700/50 hover:bg-blue-50 dark:hover:bg-green-900/20 transition-colors text-gray-900 dark:text-white"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>

          {/* Refresh */}
          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-green-600 hover:shadow-lg hover:shadow-green-500/50 text-white transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-blue-200 dark:border-green-700/50 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                Severity
              </label>
              <select
                value={filter.severity || ''}
                onChange={(e) => onFilterChange({ ...filter, severity: e.target.value || undefined })}
                className="w-full px-3 py-2 rounded-lg border border-blue-300 dark:border-green-700/50 bg-white dark:bg-black text-gray-900 dark:text-white"
              >
                <option value="">All Severities</option>
                {severities.map(severity => (
                  <option key={severity} value={severity}>
                    {severity.charAt(0).toUpperCase() + severity.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                Status
              </label>
              <select
                value={filter.status || ''}
                onChange={(e) => onFilterChange({ ...filter, status: e.target.value || undefined })}
                className="w-full px-3 py-2 rounded-lg border border-blue-300 dark:border-green-700/50 bg-white dark:bg-black text-gray-900 dark:text-white"
              >
                <option value="">All Statuses</option>
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status.replace('_', ' ').toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>
        )}
      </div>

      {/* Alerts List */}
      <div className="bg-white dark:bg-black rounded-xl shadow-lg border border-blue-200 dark:border-green-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-blue-200 dark:border-green-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Alerts ({filteredAlerts.length})
          </h3>
        </div>

        <div className="divide-y divide-blue-100 dark:divide-green-700/50 max-h-150 overflow-y-auto">
          {loading ? (
            <div className="p-6 text-center text-gray-600 dark:text-gray-400">
              Loading alerts...
            </div>
          ) : filteredAlerts.length === 0 ? (
            <div className="p-6 text-center text-gray-600 dark:text-gray-400">
              No alerts found
            </div>
          ) : (
            filteredAlerts.map((alert, idx) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02 }}
              >
                <AlertCard alert={alert} />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
