import request from './index'
import type { BusinessItem, BusinessQuery } from '@/types'

export function getBusinessPage(params: BusinessQuery) {
  return request.paginate<BusinessItem>('/business', params)
}

export function createBusiness(data: Partial<BusinessItem>) {
  return request.post<BusinessItem>('/business', data)
}

export function updateBusiness(id: number, data: Partial<BusinessItem>) {
  return request.put<BusinessItem>(`/business/${id}`, data)
}

export function deleteBusiness(id: number) {
  return request.del(`/business/${id}`)
}
