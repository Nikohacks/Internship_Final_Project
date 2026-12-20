import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar'
import Header from './Header'
import Overview from '../views/Overview'
import AlertsView from '../views/AlertsView'
import LogsView from '../views/LogsView'
import AnalyticsView from '../views/AnalyticsView'
import AdminPage from '../../pages/AdminPage'
import SettingsPage from '../../pages/SettingsPage'
import UserProfilePage from '../../pages/UserProfilePage'
import { useAuth } from '../../context/AuthContext'
import { fetchAlerts, fetchStats } from '../../lib/api'
import type { Alert, AlertStats, AlertFilters, ViewMode } from '../../types'

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [stats, setStats] = useState<AlertStats>({
    total: 0,
    firing: 0,
    resolved: 0,
    by_severity: { critical: 0, high: 0, medium: 0, low: 0 }
  })
  const [filter, setFilter] = useState<AlertFilters>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    try {
      const [alertData, statsData] = await Promise.all([
        fetchAlerts({ ...filter, limit: 200 }),
        fetchStats(),
      ])
      setAlerts(alertData)
      setStats(statsData)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 5000)
    return () => clearInterval(interval)
  }, [loadData])

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white transition-colors">
      <div className="flex min-h-screen">
        <Sidebar 
          firingCount={stats.firing} 
        />
        
        <main className="flex-1 min-w-0">
          <Header 
            error={error}
            onRetry={loadData}
            user={user}
            onLogout={handleLogout}
          />
          
          <div className="mx-auto max-w-[1800px] px-4 py-6 sm:px-6 lg:px-8">
            <Routes>
              <Route
                path="/"
                element={
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <Overview 
                      stats={stats} 
                      alerts={alerts}
                      loading={loading}
                    />
                  </motion.div>
                }
              />
              <Route
                path="/alerts"
                element={
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <AlertsView
                      alerts={alerts}
                      filter={filter}
                      onFilterChange={setFilter}
                      onRefresh={loadData}
                      loading={loading}
                    />
                  </motion.div>
                }
              />
              <Route
                path="/logs"
                element={
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <LogsView />
                  </motion.div>
                }
              />
              <Route
                path="/analytics"
                element={
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <AnalyticsView alerts={alerts} stats={stats} />
                  </motion.div>
                }
              />
              <Route
                path="/admin"
                element={
                  user?.role === 'admin' ? (
                    <motion.div
                      variants={pageVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                    >
                      <AdminPage />
                    </motion.div>
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                }
              />
              <Route
                path="/settings"
                element={
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <SettingsPage />
                  </motion.div>
                }
              />
              <Route
                path="/profile"
                element={
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                  >
                    <UserProfilePage />
                  </motion.div>
                }
              />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}
