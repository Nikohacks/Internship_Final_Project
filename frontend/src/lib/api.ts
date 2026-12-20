import type {
  Alert,
  AlertStats,
  AlertFilters,
  TimeseriesParams,
  TimeseriesResponse,
  AlertStatus,
} from '../types'

const API_BASE = '/api'

async function fetchJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const resp = await fetch(`${API_BASE}${url}`, options)
  if (!resp.ok) {
    throw new Error(`API error ${resp.status}: ${resp.statusText}`)
  }
  return resp.json()
}

export async function fetchAlerts(params: AlertFilters = {}): Promise<Alert[]> {
  const qs = new URLSearchParams()
  if (params.status) qs.set('status', params.status)
  if (params.severity) qs.set('severity', params.severity)
  if (params.alert_name) qs.set('alert_name', params.alert_name)
  if (params.limit) qs.set('limit', params.limit.toString())
  if (params.offset) qs.set('offset', params.offset.toString())
  
  const suffix = qs.toString() ? `?${qs}` : ''
  return fetchJson<Alert[]>(`/alerts${suffix}`)
}

export async function fetchStats(): Promise<AlertStats> {
  return fetchJson<AlertStats>('/alerts/stats')
}

export async function updateAlertStatus(
  alertId: number,
  status: AlertStatus
): Promise<Alert> {
  return fetchJson<Alert>(`/alerts/${alertId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
}

export async function fetchTimeseries(
  params: TimeseriesParams
): Promise<TimeseriesResponse> {
  const qs = new URLSearchParams({
    start: params.start,
    end: params.end,
    interval: params.interval || '1h',
  })
  
  if (params.levels?.length) {
    qs.set('levels', params.levels.join(','))
  }
  if (params.query) {
    qs.set('query', params.query)
  }
  
  return fetchJson<TimeseriesResponse>(`/logs/timeseries?${qs}`)
}

export function getAlertNames(alerts: Alert[]): string[] {
  return [...new Set(alerts.map(a => a.alert_name))].sort()
}
