import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { isAuthenticated } from '@/utils/token'

// 模块路由（懒加载注册）
import dashboardRoutes from './modules/dashboard'
import userRoutes from './modules/user'
import systemRoutes from './modules/system'
import businessRoutes from './modules/business'

/** 静态路由 — 无需登录即可访问 */
const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: '/dashboard',
    children: [
      ...dashboardRoutes,
      ...userRoutes,
      ...systemRoutes,
      ...businessRoutes,
    ],
    meta: { requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '404' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
})

/** 路由守卫 — 未登录 → 登录页 */
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
})

export default router
