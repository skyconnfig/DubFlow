import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/business',
    name: 'Business',
    component: () => import('@/views/business/index.vue'),
    meta: { title: '业务管理', icon: 'FolderOpenOutline' },
  },
]

export default routes
