import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  Flame 
} from 'lucide-react'
import StatsCard from '../cards/StatsCard'
import AlertCard from '../cards/AlertCard'
import type { AlertStats, Alert } from '../../types'

interface OverviewProps {
  stats: AlertStats
  alerts: Alert[]
  loading: boolean
}

export default function Overview({ stats, alerts, loading }: OverviewProps) {
  const navigate = useNavigate()
  const recentAlerts = alerts.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Alerts"
          value={stats.total}
          icon={Activity}
          variant="default"
          loading={loading}
        />
        <StatsCard
          title="Firing Alerts"
          value={stats.firing}
          icon={Flame}
          variant="danger"
          loading={loading}
        />
        <StatsCard
          title="Critical Alerts"
          value={stats.by_severity.critical}
          icon={AlertTriangle}
          variant="warning"
          loading={loading}
        />
        <StatsCard
          title="Resolved"
          value={stats.resolved}
          icon={CheckCircle2}
          variant="success"
          loading={loading}
        />
      </div>

      {/* Recent Alerts */}
      <div className="bg-white dark:bg-black rounded-xl shadow-lg dark:shadow-green-500/20 border border-gray-200 dark:border-green-500/30 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-green-500/30 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-green-400">
            Recent Alerts
          </h3>
          <button
            onClick={() => navigate('/dashboard/alerts')}
            className="text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
          >
            View All →
          </button>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {loading ? (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
              Loading alerts...
            </div>
          ) : recentAlerts.length === 0 ? (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400">
              No recent alerts
            </div>
          ) : (
            recentAlerts.map((alert, idx) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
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
