import request from './index'
import type { DashboardStats, ChartData } from '@/types'

export function getDashboardStats() {
  return request.get<DashboardStats>('/dashboard/stats')
}

export function getLineChartData() {
  return request.get<ChartData[]>('/dashboard/chart/line')
}

export function getBarChartData() {
  return request.get<ChartData[]>('/dashboard/chart/bar')
}

export function getPieChartData() {
  return request.get<{ name: string; value: number }[]>('/dashboard/chart/pie')
}
