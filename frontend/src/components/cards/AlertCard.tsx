import { motion } from 'framer-motion'
import { Clock, Tag } from 'lucide-react'
import { getSeverityBg, getStatusColor, formatRelativeTime } from '../../lib/utils'
import type { Alert } from '../../types'

interface AlertCardProps {
  alert: Alert
}

export default function AlertCard({ alert }: AlertCardProps) {
  return (
    <div className="p-6 hover:bg-blue-50 dark:hover:bg-green-900/20 transition-colors border-b border-blue-100 dark:border-green-700/50">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 text-xs font-semibold rounded border ${getSeverityBg(alert.severity)}`}>
              {alert.severity.toUpperCase()}
            </span>
            <span className={`px-2 py-1 text-xs font-semibold rounded border ${getStatusColor(alert.status)}`}>
              {alert.status.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
            {alert.alert_name}
          </h4>

          {alert.annotations.summary && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {alert.annotations.summary}
            </p>
          )}

          <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{formatRelativeTime(alert.starts_at)}</span>
            </div>
            {Object.keys(alert.labels).length > 0 && (
              <div className="flex items-center gap-1">
                <Tag className="w-3 h-3" />
                <span>{Object.keys(alert.labels).length} labels</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
