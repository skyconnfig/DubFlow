/**
 * Axios 二次封装
 *
 * ── 功能 ──
 * • 统一 baseURL / 超时 / 请求拦截（Token 注入）
 * • 响应拦截（自动 401 跳转、业务码统一处理）
 * • 请求 / 响应日志（开发环境）
 *
 * ── 用法 ──
 *   import request from '@/api'
 *   request.get('/users')
 *   request.post('/users', data)
 *   request.paginate('/users', { page: 1, pageSize: 10 })
 */

import axios, { AxiosError, type AxiosInstance, type AxiosRequestConfig } from 'axios'
import type { ApiResult, PageParams, PageResult } from '@/types'

// ============================================================
// 实例
// ============================================================

const instance: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

// ============================================================
// 请求拦截 — 注入 Token
// ============================================================

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  if (import.meta.env.DEV) {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, config.params || config.data)
  }

  return config
})

// ============================================================
// 响应拦截 — 统一错误处理
// ============================================================

instance.interceptors.response.use(
  (res) => {
    const data = res.data as ApiResult

    // 业务错误（code !== 0）
    if (data.code !== undefined && data.code !== 0) {
      if (data.code === 401) {
        localStorage.removeItem('token')
        window.location.hash = '#/login'
      }
      return Promise.reject(new Error(data.message || '请求失败'))
    }

    return res
  },
  (err: AxiosError) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.hash = '#/login'
    }

    if (import.meta.env.DEV) {
      console.error('[API Error]', err.message)
    }

    return Promise.reject(err)
  }
)

// ============================================================
// 泛型请求方法
// ============================================================

function get<T = any>(url: string, params?: Record<string, any>, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  return instance.get(url, { params, ...config }).then((r) => r.data)
}

function post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  return instance.post(url, data, config).then((r) => r.data)
}

function put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  return instance.put(url, data, config).then((r) => r.data)
}

function del<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  return instance.delete(url, config).then((r) => r.data)
}

/** 分页查询快捷方法 — 后端返回 { list, total, page, pageSize } */
async function paginate<T = any>(url: string, params: PageParams & Record<string, any>): Promise<PageResult<T>> {
  const res = await get<PageResult<T>>(url, params)
  return res.data
}

export default { get, post, put, del, paginate, instance }
