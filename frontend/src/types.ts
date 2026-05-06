// ============================================================
// API 统一响应类型
// ============================================================

/** 分页查询参数 */
export interface PageParams {
  page: number
  pageSize: number
}

/** 统一分页响应 */
export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/** 统一 API 响应格式 */
export interface ApiResult<T = any> {
  code: number
  message: string
  data: T
}

// ============================================================
// 用户模块
// ============================================================

export interface UserInfo {
  id: number
  username: string
  nickname: string
  email: string
  avatar: string
  status: 0 | 1
  roleIds: number[]
  createTime: string
}

export interface UserQuery extends PageParams {
  username?: string
  status?: 0 | 1
}

export interface UserForm {
  username: string
  nickname: string
  email?: string
  password?: string
  status: 0 | 1
  roleIds: number[]
}

// ============================================================
// 角色 / 权限
// ============================================================

export interface RoleInfo {
  id: number
  name: string
  code: string
  description: string
  status: 0 | 1
  menuIds: number[]
  createTime: string
}

export interface MenuInfo {
  id: number
  parentId: number
  name: string
  path: string
  icon: string
  type: 'menu' | 'button' | 'dir'
  permission: string
  sort: number
  children?: MenuInfo[]
}

// ============================================================
// 日志
// ============================================================

export interface OperationLog {
  id: number
  userId: number
  username: string
  action: string
  module: string
  ip: string
  duration: number
  createTime: string
}

export interface LoginLog {
  id: number
  username: string
  ip: string
  status: 'success' | 'fail'
  message: string
  createTime: string
}

// ============================================================
// 仪表盘
// ============================================================

export interface DashboardStats {
  totalUsers: number
  totalVideos: number
  todayUploads: number
  activeUsers: number
  cpuUsage: number
  memoryUsage: number
  diskUsage: number
  uptime: string
}

export interface ChartData {
  date: string
  value: number
}

// ============================================================
// 业务模块
// ============================================================

export interface BusinessItem {
  id: number
  title: string
  description: string
  status: 0 | 1
  sort: number
  createTime: string
}

export interface BusinessQuery extends PageParams {
  title?: string
  status?: 0 | 1
}
