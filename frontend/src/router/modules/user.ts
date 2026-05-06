import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/user',
    name: 'User',
    component: () => import('@/views/user/index.vue'),
    meta: { title: '用户管理', icon: 'PeopleOutline' },
  },
  {
    path: '/role',
    name: 'Role',
    component: () => import('@/views/role/index.vue'),
    meta: { title: '角色管理', icon: 'ShieldOutline' },
  },
  {
    path: '/menu',
    name: 'Menu',
    component: () => import('@/views/menu/index.vue'),
    meta: { title: '菜单管理', icon: 'MenuOutline' },
  },
]

export default routes
