import request from './index'
import type { MenuInfo } from '@/types'

export function getMenuTree() {
  return request.get<MenuInfo[]>('/menus/tree')
}

export function createMenu(data: Partial<MenuInfo>) {
  return request.post<MenuInfo>('/menus', data)
}

export function updateMenu(id: number, data: Partial<MenuInfo>) {
  return request.put<MenuInfo>(`/menus/${id}`, data)
}

export function deleteMenu(id: number) {
  return request.del(`/menus/${id}`)
}
