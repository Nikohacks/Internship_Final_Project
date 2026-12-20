import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Calendar } from 'lucide-react'
import { fetchTimeseries } from '../../lib/api'
import type { TimeseriesDataPoint } from '../../types'

export default function LogsView() {
  const [logs, setLogs] = useState<TimeseriesDataPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadLogs = async () => {
      try {
        setError(null)
        const end = new Date()
        const start = new Date(end.getTime() - 24 * 60 * 60 * 1000)
        
        const result = await fetchTimeseries({
          start: start.toISOString(),
          end: end.toISOString(),
          interval: '1h',
          query: searchQuery || undefined,
        })
        
        setLogs(result.data)
      } catch (error) {
        console.error('Failed to load logs:', error)
        setError('VictoriaLogs is not available. System logs require VictoriaLogs to be running.')
        setLogs([])
      } finally {
        setLoading(false)
      }
    }

    loadLogs()
    const interval = setInterval(loadLogs, 10000)
    return () => clearInterval(interval)
  }, [searchQuery])

  return (
    <div className="space-y-6">
      {/* Error Message */}
      {error && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700/50 rounded-lg p-4">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">{error}</p>
        </div>
      )}

      {/* Search */}
      <div className="bg-white dark:bg-black rounded-xl shadow-lg border border-blue-200 dark:border-green-700/50 p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-blue-300 dark:border-green-700/50 bg-white dark:bg-black text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white dark:bg-black rounded-xl shadow-lg border border-blue-200 dark:border-green-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-blue-200 dark:border-green-700/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            System Logs
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-50 dark:bg-green-900/20">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Count
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-100 dark:divide-green-700/50">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">
                    Loading logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">
                    No logs found
                  </td>
                </tr>
              ) : (
                logs.map((log, idx) => (
                  <motion.tr
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.02 }}
                    className="hover:bg-blue-50 dark:hover:bg-green-900/20"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(log.time).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${
                        log.level === 'error' || log.level === 'ERROR'
                          ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                          : log.level === 'warning' || log.level === 'WARN'
                          ? 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400'
                          : 'bg-green-500/10 text-green-600 dark:text-green-400'
                      }`}>
                        {log.level.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {log.count}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
