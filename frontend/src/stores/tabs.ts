import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface TabItem {
  title: string
  path: string
  closable: boolean
}

export const useTabsStore = defineStore('tabs', () => {
  const tabs = ref<TabItem[]>([
    { title: '仪表盘', path: '/dashboard', closable: false },
  ])
  const activePath = ref('/dashboard')

  const activeIndex = computed(() =>
    tabs.value.findIndex((t) => t.path === activePath.value)
  )

  function addTab(tab: TabItem) {
    if (!tabs.value.some((t) => t.path === tab.path)) {
      tabs.value.push(tab)
    }
    activePath.value = tab.path
  }

  function removeTab(path: string) {
    const idx = tabs.value.findIndex((t) => t.path === path)
    if (idx === -1 || !tabs.value[idx].closable) return

    tabs.value.splice(idx, 1)

    // 如果关闭的是当前激活的 tab，切换到相邻 tab
    if (activePath.value === path) {
      activePath.value = tabs.value[Math.min(idx, tabs.value.length - 1)]?.path || '/dashboard'
    }
  }

  function setActive(path: string) {
    activePath.value = path
  }

  function closeOthers(path: string) {
    tabs.value = tabs.value.filter((t) => !t.closable || t.path === path)
    activePath.value = path
  }

  function closeAll() {
    tabs.value = tabs.value.filter((t) => !t.closable)
    activePath.value = tabs.value[0]?.path || '/dashboard'
  }

  return {
    tabs,
    activePath,
    activeIndex,
    addTab,
    removeTab,
    setActive,
    closeOthers,
    closeAll,
  }
})
