import request from '@/utils/http'

export interface VisitStats {
  todayVisitors: number
  todayPV: number
  totalVisitors: number
  totalPV: number
  dailyVisitors: Record<string, number>
  hourlyVisitors?: Record<string, number>
  hourlyPV?: Record<string, number>
}

export const recordVisit = () => {
  return request.post<Record<string, unknown>>({
    url: '/api/v1/visit/record',
    showErrorMessage: false
  })
}

export const fetchVisitStatistics = () => {
  return request.get<VisitStats>({
    url: '/api/v1/visit/statistics'
  })
}
