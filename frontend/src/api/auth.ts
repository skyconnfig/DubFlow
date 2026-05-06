import request from './index'
import type { UserInfo } from '@/types'

/** 登录 */
export function loginApi(data: { username: string; password: string }) {
  return request.post<{ token: string; user: UserInfo }>('/auth/login', data)
}

/** 退出登录 */
export function logoutApi() {
  return request.post('/auth/logout')
}

/** 获取当前登录用户信息 */
export function getUserInfoApi() {
  return request.get<UserInfo>('/auth/userinfo')
}
