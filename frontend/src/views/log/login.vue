<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>登录日志</h2>
      </div>
      <div class="search-bar">
        <n-input v-model:value="query.username" placeholder="用户名" clearable style="width: 200px" />
        <n-button @click="fetchData">搜索</n-button>
      </div>
      <n-data-table :columns="columns" :data="data" :loading="loading" :bordered="false" :pagination="pagination" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { h, reactive, ref } from 'vue'
import type { DataTableColumn } from 'naive-ui'
import { getLoginLogPage } from '@/api/log'
import type { LoginLog } from '@/types'
import { NTag } from 'naive-ui'

const data = ref<LoginLog[]>([])
const loading = ref(false)
const query = reactive({ page: 1, pageSize: 10, username: undefined as string | undefined })

const pagination = reactive({
  page: 1, pageSize: 10, pageCount: 1, pageSizes: [10, 20, 50],
  onChange: (p: number) => { query.page = p; fetchData() },
  onUpdatePageSize: (s: number) => { query.pageSize = s; query.page = 1; fetchData() },
})

const columns: DataTableColumn<LoginLog>[] = [
  { title: 'ID', key: 'id', width: 70 },
  { title: '用户名', key: 'username', width: 100 },
  { title: 'IP', key: 'ip', width: 130 },
  {
    title: '状态', key: 'status', width: 80,
    render: (row) => h(NTag, { type: row.status === 'success' ? 'success' : 'error', size: 'small' }, { default: () => row.status === 'success' ? '成功' : '失败' }),
  },
  { title: '消息', key: 'message', ellipsis: { tooltip: true } },
  { title: '时间', key: 'createTime', width: 170 },
]

async function fetchData() {
  loading.value = true
  try {
    const res = await getLoginLogPage(query)
    data.value = res.list
    pagination.pageCount = Math.ceil(res.total / query.pageSize) || 1
  } finally {
    loading.value = false
  }
}

fetchData()
</script>
