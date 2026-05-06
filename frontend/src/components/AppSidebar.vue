<template>
  <n-layout-sider
    bordered
    :collapsed="collapsed"
    :collapsed-width="64"
    :width="240"
    :native-scrollbar="false"
    :style="{ background: '#111827' }"
  >
    <AppLogo :collapsed="collapsed" />
    <n-menu
      :value="activeKey"
      :collapsed="collapsed"
      :collapsed-width="64"
      :collapsed-icon-size="22"
      :options="menuOptions"
      :inverted="true"
      @update:value="handleMenuSelect"
    />
  </n-layout-sider>
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useTabsStore } from '@/stores/tabs'
import { NIcon } from 'naive-ui'
import {
  StatsChartOutline,
  PeopleOutline,
  ShieldOutline,
  MenuOutline,
  ClipboardOutline,
  TimeOutline,
  ServerOutline,
  FolderOpenOutline,
} from '@vicons/ionicons5'
import AppLogo from './AppLogo.vue'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const tabsStore = useTabsStore()

const collapsed = computed(() => appStore.sidebarCollapsed)
const activeKey = computed(() => route.path)

function renderIcon(icon: string) {
  const iconMap: Record<string, any> = {
    StatsChartOutline,
    PeopleOutline,
    ShieldOutline,
    MenuOutline,
    ClipboardOutline,
    TimeOutline,
    ServerOutline,
    FolderOpenOutline,
  }
  const comp = iconMap[icon]
  return comp ? () => h(NIcon, null, { default: () => h(comp) }) : undefined
}

const menuOptions = computed(() => [
  {
    label: '数据概览',
    key: '/dashboard',
    icon: renderIcon('StatsChartOutline'),
  },
  {
    label: '权限管理',
    key: 'auth',
    children: [
      { label: '用户管理', key: '/user', icon: renderIcon('PeopleOutline') },
      { label: '角色管理', key: '/role', icon: renderIcon('ShieldOutline') },
      { label: '菜单管理', key: '/menu', icon: renderIcon('MenuOutline') },
    ],
  },
  {
    label: '系统管理',
    key: 'system',
    children: [
      { label: '操作日志', key: '/log/operation', icon: renderIcon('ClipboardOutline') },
      { label: '登录日志', key: '/log/login', icon: renderIcon('TimeOutline') },
      { label: '在线用户', key: '/online', icon: renderIcon('ServerOutline') },
    ],
  },
  {
    label: '业务模块',
    key: '/business',
    icon: renderIcon('FolderOpenOutline'),
  },
])

function handleMenuSelect(key: string) {
  const item = menuOptions.value.find((m) => m.key === key)
  if (item && (item as any).children) return // group

  const tabs: Record<string, string> = {
    '/dashboard': '数据概览',
    '/user': '用户管理',
    '/role': '角色管理',
    '/menu': '菜单管理',
    '/log/operation': '操作日志',
    '/log/login': '登录日志',
    '/online': '在线用户',
    '/business': '业务管理',
  }

  tabsStore.addTab({ title: tabs[key] || key, path: key, closable: key !== '/dashboard' })
  router.push(key)
}
</script>
