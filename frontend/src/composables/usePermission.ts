import { useAuthStore } from '@/stores/auth'

/**
 * 权限校验组合函数
 *
 * 在模板中使用:
 *   <n-button v-if="hasPermission('user:create')">新增</n-button>
 *
 * 在 script 中使用:
 *   const { hasPermission } = usePermission()
 *   if (hasPermission('user:delete')) { ... }
 */
export function usePermission() {
  const authStore = useAuthStore()

  function hasPermission(code: string): boolean {
    return authStore.hasPermission(code)
  }

  /** 多权限或校验（满足一个即可） */
  function hasAnyPermission(codes: string[]): boolean {
    return codes.some((code) => authStore.hasPermission(code))
  }

  /** 多权限与校验（全部满足） */
  function hasAllPermissions(codes: string[]): boolean {
    return codes.every((code) => authStore.hasPermission(code))
  }

  return { hasPermission, hasAnyPermission, hasAllPermissions }
}
