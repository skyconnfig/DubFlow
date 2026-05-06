import request from './index'
import type { UserInfo, UserQuery, UserForm } from '@/types'

export function getUserPage(params: UserQuery) {
  return request.paginate<UserInfo>('/users', params)
}

export function createUser(data: UserForm) {
  return request.post<UserInfo>('/users', data)
}

export function updateUser(id: number, data: Partial<UserForm>) {
  return request.put<UserInfo>(`/users/${id}`, data)
}

export function deleteUser(id: number) {
  return request.del(`/users/${id}`)
}
