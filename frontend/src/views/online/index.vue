<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>在线用户</h2>
        <n-button @click="fetchData">
          <template #icon><n-icon :component="RefreshOutline" /></template>
          刷新
        </n-button>
      </div>

      <n-empty v-if="!loading && data.length === 0" description="暂无在线用户" style="padding: 60px 0" />

      <n-data-table
        v-else
        :columns="columns"
        :data="data"
        :loading="loading"
        :bordered="false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { h, ref } from 'vue'
import type { DataTableColumn } from 'naive-ui'
import { RefreshOutline, LogOutOutline } from '@vicons/ionicons5'
import { NTag, NButton, NIcon, useMessage, useDialog } from 'naive-ui'

const message = useMessage()
const dialog = useDialog()

interface OnlineUser {
  id: number
  username: string
  nickname: string
  ip: string
  loginTime: string
  lastActive: string
}

const data = ref<OnlineUser[]>([])
const loading = ref(false)

const columns: DataTableColumn<OnlineUser>[] = [
  { title: 'ID', key: 'id', width: 70 },
  { title: '用户名', key: 'username', width: 100 },
  { title: '昵称', key: 'nickname' },
  { title: 'IP', key: 'ip', width: 130 },
  { title: '登录时间', key: 'loginTime', width: 170 },
  { title: '最后活跃', key: 'lastActive', width: 170 },
  {
    title: '操作', key: 'actions', width: 100,
    render: (row) => h(NButton, {
      size: 'small', text: true, type: 'error',
      onClick: () => {
        dialog.warning({
          title: '强制下线', content: `确定要将用户 ${row.username} 强制下线吗？`,
          positiveText: '确定', negativeText: '取消',
          onPositiveClick: () => message.success('已强制下线'),
        })
      },
    }, { default: () => h(NIcon, null, { default: () => h(LogOutOutline) }) }),
  },
]

async function fetchData() {
  loading.value = true
  // 模拟数据
  setTimeout(() => {
    data.value = [
      { id: 1, username: 'admin', nickname: '管理员', ip: '192.168.1.1', loginTime: '2026-05-06 09:00:00', lastActive: '2026-05-06 10:30:00' },
      { id: 2, username: 'user1', nickname: '用户一', ip: '192.168.1.2', loginTime: '2026-05-06 09:30:00', lastActive: '2026-05-06 10:25:00' },
    ]
    loading.value = false
  }, 300)
}

fetchData()
</script>
