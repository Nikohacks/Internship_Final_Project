import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  Shield,
  Settings,
  Activity,
  Database,
  Server,
  HardDrive,
  Cpu,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  UserPlus,
  UserMinus,
  RefreshCw,
  Edit,
  Trash2,
  X,
} from 'lucide-react'

interface User {
  id: number
  username: string
  role: 'Admin' | 'Analyst' | 'Viewer'
  status: 'active' | 'inactive'
  lastLogin: string
}

interface AdminPageProps {
  // Props can be added for real data
}

export default function AdminPage({}: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'system'>('overview')
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState<User[]>([
    { id: 1, username: 'admin', role: 'Admin', status: 'active', lastLogin: '2 mins ago' },
    { id: 2, username: 'john.doe', role: 'Analyst', status: 'active', lastLogin: '15 mins ago' },
    { id: 3, username: 'jane.smith', role: 'Analyst', status: 'active', lastLogin: '1 hour ago' },
    { id: 4, username: 'bob.wilson', role: 'Viewer', status: 'inactive', lastLogin: '2 days ago' },
    { id: 5, username: 'alice.brown', role: 'Analyst', status: 'active', lastLogin: '30 mins ago' },
  ])

  const [showAddUser, setShowAddUser] = useState(false)
  const [newUser, setNewUser] = useState({ username: '', role: 'Analyst' as User['role'] })
  const [editingUser, setEditingUser] = useState<number | null>(null)

  // Demo Data - System stats that update
  const [systemStats, setSystemStats] = useState({
    cpuUsage: 42,
    memoryUsage: 68,
    diskUsage: 54,
    networkTraffic: 1.2,
    uptime: '45 days',
    activeConnections: 1247,
  })

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats(prev => ({
        ...prev,
        cpuUsage: Math.min(100, Math.max(10, prev.cpuUsage + (Math.random() - 0.5) * 10)),
        memoryUsage: Math.min(100, Math.max(20, prev.memoryUsage + (Math.random() - 0.5) * 5)),
        activeConnections: Math.max(1000, prev.activeConnections + Math.floor((Math.random() - 0.5) * 20)),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const systemLogs = [
    { time: '10:45:23', level: 'INFO', message: 'System health check completed successfully' },
    { time: '10:44:12', level: 'WARN', message: 'High memory usage detected on node-3' },
    { time: '10:43:05', level: 'INFO', message: 'User admin logged in from 192.168.1.100' },
    { time: '10:42:18', level: 'ERROR', message: 'Failed to connect to backup database' },
    { time: '10:41:42', level: 'INFO', message: 'Scheduled backup completed' },
  ]

  const handleRefresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1000)
  }

  const handleAddUser = () => {
    if (newUser.username.trim()) {
      const user: User = {
        id: Math.max(...users.map(u => u.id)) + 1,
        username: newUser.username,
        role: newUser.role,
        status: 'active',
        lastLogin: 'Just now',
      }
      setUsers([...users, user])
      setNewUser({ username: '', role: 'Analyst' })
      setShowAddUser(false)
    }
  }

  const handleDeleteUser = (id: number) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id))
    }
  }

  const handleToggleStatus = (id: number) => {
    setUsers(users.map(u => 
      u.id === id 
        ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
        : u
    ))
  }

  const handleUpdateRole = (id: number, role: User['role']) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, role } : u
    ))
    setEditingUser(null)
  }

  const getUsageColor = (usage: number) => {
    if (usage >= 80) return 'text-red-600 dark:text-red-400'
    if (usage >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  const getUsageBg = (usage: number) => {
    if (usage >= 80) return 'bg-red-500'
    if (usage >= 60) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Dashboard
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            System administration and user management
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </motion.button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'overview' as const, label: 'Overview', icon: Activity },
          { id: 'users' as const, label: 'Users', icon: Users },
          { id: 'system' as const, label: 'System', icon: Server },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-cyan-600 dark:text-cyan-400 border-b-2 border-cyan-600 dark:border-cyan-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-linear-to-br from-blue-500 to-cyan-600">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {systemStats.activeConnections.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Sessions</div>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-linear-to-br from-green-500 to-emerald-600">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">99.9%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">System Uptime</div>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-linear-to-br from-yellow-500 to-orange-500">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">12</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">System Warnings</div>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-linear-to-br from-purple-500 to-pink-600">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">2.4TB</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Data Processed</div>
            </div>
          </div>

          {/* System Resources - Now with real-time updates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5" />
                CPU Usage
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current</span>
                    <span className={`text-lg font-bold ${getUsageColor(systemStats.cpuUsage)}`}>
                      {systemStats.cpuUsage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${getUsageBg(systemStats.cpuUsage)}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${systemStats.cpuUsage}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <HardDrive className="w-5 h-5" />
                Memory Usage
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current</span>
                    <span className={`text-lg font-bold ${getUsageColor(systemStats.memoryUsage)}`}>
                      {systemStats.memoryUsage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${getUsageBg(systemStats.memoryUsage)}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${systemStats.memoryUsage}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Logs */}
          <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              System Logs
            </h3>
            <div className="space-y-2">
              {systemLogs.map((log, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400 w-20">
                    {log.time}
                  </span>
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                    log.level === 'ERROR'
                      ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                      : log.level === 'WARN'
                      ? 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400'
                      : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                  }`}>
                    {log.level}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                    {log.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Users Tab - Now fully functional */}
      {activeTab === 'users' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Total Users: <span className="font-semibold text-gray-900 dark:text-white">{users.length}</span>
            </div>
            <button 
              onClick={() => setShowAddUser(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors"
            >
              <UserPlus className="w-5 h-5" />
              Add User
            </button>
          </div>

          {/* Add User Modal */}
          {showAddUser && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-2xl max-w-md w-full mx-4"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Add New User</h3>
                  <button 
                    onClick={() => setShowAddUser(false)}
                    className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={newUser.username}
                      onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                      placeholder="Enter username"
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Role
                    </label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value as User['role'] })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Analyst">Analyst</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddUser}
                      className="flex-1 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors"
                    >
                      Add User
                    </button>
                    <button
                      onClick={() => setShowAddUser(false)}
                      className="flex-1 px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Username
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Last Login
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                          <span className="text-sm font-bold text-white">
                            {user.username[0].toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {user.username}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingUser === user.id ? (
                        <select
                          value={user.role}
                          onChange={(e) => handleUpdateRole(user.id, e.target.value as User['role'])}
                          className="px-2 py-1 text-xs font-semibold rounded border bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Analyst">Analyst</option>
                          <option value="Viewer">Viewer</option>
                        </select>
                      ) : (
                        <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          {user.role}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleStatus(user.id)}
                        className={`px-2 py-1 text-xs font-semibold rounded transition-colors ${
                          user.status === 'active'
                            ? 'bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20'
                            : 'bg-gray-500/10 text-gray-600 dark:text-gray-400 hover:bg-gray-500/20'
                        }`}
                      >
                        {user.status.toUpperCase()}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {user.lastLogin}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setEditingUser(editingUser === user.id ? null : user.id)}
                          className="p-1 rounded hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-colors"
                          title="Edit role"
                        >
                          <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                          title="Delete user"
                        >
                          <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* System Tab */}
      {activeTab === 'system' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: 'System Uptime', value: systemStats.uptime, icon: Clock, color: 'from-green-500 to-emerald-600' },
              { label: 'Active Connections', value: systemStats.activeConnections.toLocaleString(), icon: Activity, color: 'from-blue-500 to-cyan-600' },
              { label: 'Disk Usage', value: `${systemStats.diskUsage}%`, icon: HardDrive, color: 'from-purple-500 to-pink-600' },
              { label: 'Network Traffic', value: `${systemStats.networkTraffic} GB/s`, icon: Server, color: 'from-orange-500 to-red-600' },
              { label: 'CPU Usage', value: `${systemStats.cpuUsage.toFixed(1)}%`, icon: Cpu, color: 'from-cyan-500 to-blue-600' },
              { label: 'Memory Usage', value: `${systemStats.memoryUsage.toFixed(1)}%`, icon: HardDrive, color: 'from-yellow-500 to-orange-500' },
            ].map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-linear-to-br ${stat.color} mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              System Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'API Version', value: 'v2.0.0' },
                { label: 'Database', value: 'Elasticsearch 8.x' },
                { label: 'Cache', value: 'Redis 7.x' },
                { label: 'Message Queue', value: 'RabbitMQ' },
                { label: 'Log Aggregation', value: 'Filebeat + Logstash' },
                { label: 'Monitoring', value: 'Prometheus + Grafana' },
              ].map((config, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-900">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{config.label}</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{config.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
