<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>操作日志</h2>
      </div>
      <div class="search-bar">
        <n-select v-model:value="query.module" :options="moduleOptions" placeholder="模块" clearable style="width: 150px" />
        <n-button @click="fetchData">搜索</n-button>
      </div>
      <n-data-table :columns="columns" :data="data" :loading="loading" :bordered="false" :pagination="pagination" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { h, reactive, ref } from 'vue'
import type { DataTableColumn } from 'naive-ui'
import { getOperationLogPage } from '@/api/log'
import type { OperationLog } from '@/types'
import { NTag } from 'naive-ui'

const data = ref<OperationLog[]>([])
const loading = ref(false)
const query = reactive({ page: 1, pageSize: 10, module: undefined as string | undefined })

const pagination = reactive({
  page: 1, pageSize: 10, pageCount: 1, pageSizes: [10, 20, 50],
  onChange: (p: number) => { query.page = p; fetchData() },
  onUpdatePageSize: (s: number) => { query.pageSize = s; query.page = 1; fetchData() },
})

const moduleOptions = [
  { label: '用户管理', value: 'user' },
  { label: '角色管理', value: 'role' },
  { label: '菜单管理', value: 'menu' },
  { label: '系统', value: 'system' },
]

const columns: DataTableColumn<OperationLog>[] = [
  { title: 'ID', key: 'id', width: 70 },
  { title: '用户名', key: 'username', width: 100 },
  { title: '操作', key: 'action' },
  { title: '模块', key: 'module', width: 100,
    render: (row) => h(NTag, { size: 'small' }, { default: () => row.module }) },
  { title: 'IP', key: 'ip', width: 130 },
  { title: '耗时(ms)', key: 'duration', width: 90 },
  { title: '时间', key: 'createTime', width: 170 },
]

async function fetchData() {
  loading.value = true
  try {
    const res = await getOperationLogPage(query)
    data.value = res.list
    pagination.pageCount = Math.ceil(res.total / query.pageSize) || 1
  } finally {
    loading.value = false
  }
}

fetchData()
</script>
