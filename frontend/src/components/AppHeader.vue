<template>
  <n-layout-header class="app-header" bordered>
    <div class="header-left">
      <n-button quaternary @click="appStore.toggleSidebar" class="collapse-btn">
        <template #icon>
          <n-icon :component="appStore.sidebarCollapsed ? MenuOutline : CloseOutline" />
        </template>
      </n-button>
      <n-breadcrumb>
        <n-breadcrumb-item v-for="b in breadcrumbs" :key="b">{{ b }}</n-breadcrumb-item>
      </n-breadcrumb>
    </div>
    <div class="header-right">
      <n-tooltip trigger="hover">
        <template #trigger>
          <n-button quaternary @click="handleRefresh">
            <template #icon><n-icon :component="RefreshOutline" /></template>
          </n-button>
        </template>
        刷新
      </n-tooltip>
      <n-dropdown trigger="click" :options="userMenuOptions" @select="handleUserMenu">
        <n-button quaternary class="user-btn">
          <template #icon><n-icon :component="PersonOutline" /></template>
          {{ authStore.user?.nickname || authStore.user?.username || '用户' }}
        </n-button>
      </n-dropdown>
    </div>
  </n-layout-header>
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import { useTabsStore } from '@/stores/tabs'
import { NIcon } from 'naive-ui'
import {
  MenuOutline,
  CloseOutline,
  RefreshOutline,
  PersonOutline,
  LogOutOutline,
  KeyOutline,
} from '@vicons/ionicons5'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const authStore = useAuthStore()
const tabsStore = useTabsStore()

const breadcrumbs = computed(() => {
  const parts: string[] = []
  if (route.meta?.title) parts.push(route.meta.title as string)
  return parts.length ? parts : ['']
})

const userMenuOptions = [
  { label: '修改密码', key: 'password', icon: () => h(NIcon, null, { default: () => h(KeyOutline) }) },
  { type: 'divider' as const },
  { label: '退出登录', key: 'logout', icon: () => h(NIcon, null, { default: () => h(LogOutOutline) }) },
]

function handleRefresh() {
  router.push({ path: '/redirect' + route.fullPath })
}

function handleUserMenu(key: string) {
  if (key === 'logout') {
    authStore.logout()
    router.push('/login')
  }
}
</script>

<style scoped lang="scss">
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 16px;
  background: #fff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.collapse-btn {
  font-size: 20px;
}

.user-btn {
  font-size: 14px;
}
</style>
