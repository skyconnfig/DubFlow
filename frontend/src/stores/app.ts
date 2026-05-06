import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // ---- state ----
  const sidebarCollapsed = ref(false)
  const theme = ref<'light' | 'dark'>('light')

  // ---- getter ----
  const sidebarWidth = computed(() => (sidebarCollapsed.value ? '64px' : '240px'))

  // ---- actions ----
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setTheme(t: 'light' | 'dark') {
    theme.value = t
  }

  return {
    sidebarCollapsed,
    theme,
    sidebarWidth,
    toggleSidebar,
    setTheme,
  }
})
