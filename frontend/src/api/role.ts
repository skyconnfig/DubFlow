import request from './index'
import type { RoleInfo, PageParams } from '@/types'

export function getRolePage(params: PageParams & { name?: string }) {
  return request.paginate<RoleInfo>('/roles', params)
}

export function createRole(data: Partial<RoleInfo>) {
  return request.post<RoleInfo>('/roles', data)
}

export function updateRole(id: number, data: Partial<RoleInfo>) {
  return request.put<RoleInfo>(`/roles/${id}`, data)
}

export function deleteRole(id: number) {
  return request.del(`/roles/${id}`)
}
