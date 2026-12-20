import { clsx, type ClassValue } from 'clsx'
import { format, formatDistanceToNow } from 'date-fns'
import type { Severity, AlertStatus } from '../types'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function getSeverityColor(severity: Severity): string {
  const colors = {
    critical: 'text-red-500 dark:text-red-400',
    high: 'text-orange-500 dark:text-orange-400',
    medium: 'text-yellow-500 dark:text-yellow-400',
    low: 'text-blue-500 dark:text-blue-400',
  }
  return colors[severity] || colors.low
}

export function getSeverityBg(severity: Severity): string {
  const colors = {
    critical: 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400',
    high: 'bg-orange-500/10 border-orange-500/20 text-orange-600 dark:text-orange-400',
    medium: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-600 dark:text-yellow-400',
    low: 'bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400',
  }
  return colors[severity] || colors.low
}

export function getStatusColor(status: AlertStatus): string {
  const colors = {
    firing: 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400',
    acknowledged: 'bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400',
    investigating: 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400',
    escalated: 'bg-orange-500/10 border-orange-500/20 text-orange-600 dark:text-orange-400',
    resolved: 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400',
    false_positive: 'bg-gray-500/10 border-gray-500/20 text-gray-600 dark:text-gray-400',
  }
  return colors[status] || colors.firing
}

export function formatDateTime(date: string | null): string {
  if (!date) return 'N/A'
  return format(new Date(date), 'MMM dd, yyyy HH:mm:ss')
}

export function formatRelativeTime(date: string | null): string {
  if (!date) return 'N/A'
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num)
}

export function formatCompactNumber(num: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(num)
}
