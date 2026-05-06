import request from './index'
import type { OperationLog, LoginLog, PageParams } from '@/types'

export function getOperationLogPage(params: PageParams & { module?: string }) {
  return request.paginate<OperationLog>('/logs/operation', params)
}

export function getLoginLogPage(params: PageParams & { username?: string }) {
  return request.paginate<LoginLog>('/logs/login', params)
}
