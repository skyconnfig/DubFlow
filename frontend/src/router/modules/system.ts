import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/log/operation',
    name: 'OperationLog',
    component: () => import('@/views/log/operation.vue'),
    meta: { title: '操作日志', icon: 'ClipboardOutline' },
  },
  {
    path: '/log/login',
    name: 'LoginLog',
    component: () => import('@/views/log/login.vue'),
    meta: { title: '登录日志', icon: 'TimeOutline' },
  },
  {
    path: '/online',
    name: 'OnlineUser',
    component: () => import('@/views/online/index.vue'),
    meta: { title: '在线用户', icon: 'ServerOutline' },
  },
]

export default routes
