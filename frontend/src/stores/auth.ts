import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserInfo } from '@/types'
import { loginApi, getUserInfoApi } from '@/api/auth'
import { setToken, removeToken } from '@/utils/token'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserInfo | null>(null)
  const permissions = ref<string[]>([])
  const isAuthenticated = ref(false)

  async function login(username: string, password: string) {
    const res = await loginApi({ username, password })
    setToken(res.data.token)
    user.value = res.data.user
    isAuthenticated.value = true
    return res.data
  }

  async function fetchUserInfo() {
    try {
      const res = await getUserInfoApi()
      user.value = res.data
      isAuthenticated.value = true
    } catch {
      logout()
    }
  }

  function logout() {
    removeToken()
    user.value = null
    permissions.value = []
    isAuthenticated.value = false
  }

  function hasPermission(code: string): boolean {
    return permissions.value.includes(code)
  }

  return {
    user,
    permissions,
    isAuthenticated,
    login,
    fetchUserInfo,
    logout,
    hasPermission,
  }
})
