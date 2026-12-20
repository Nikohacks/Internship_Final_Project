export interface Alert {
  id: number
  alert_name: string
  status: AlertStatus
  severity: Severity
  labels: Record<string, string>
  annotations: Record<string, string>
  starts_at: string | null
  ends_at: string | null
  created_at: string
}

export type AlertStatus = 
  | 'firing' 
  | 'acknowledged' 
  | 'investigating' 
  | 'escalated' 
  | 'resolved' 
  | 'false_positive'

export type Severity = 'critical' | 'high' | 'medium' | 'low'

export interface AlertStats {
  total: number
  firing: number
  resolved: number
  by_severity: Record<Severity, number>
}

export interface TimeseriesDataPoint {
  time: string
  level: string
  count: number
}

export interface TimeseriesResponse {
  data: TimeseriesDataPoint[]
}

export interface AlertFilters {
  status?: string
  severity?: string
  alert_name?: string
  limit?: number
  offset?: number
}

export interface TimeseriesParams {
  start: string
  end: string
  interval?: string
  levels?: string[]
  query?: string
}

export type Theme = 'light' | 'dark'

export type ViewMode = 'overview' | 'alerts' | 'logs' | 'analytics'
