<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>业务管理</h2>
        <n-button type="primary" @click="openAddModal">
          <template #icon><n-icon :component="AddOutline" /></template>
          新增
        </n-button>
      </div>

      <div class="search-bar">
        <n-input v-model:value="query.title" placeholder="标题" clearable style="width: 200px" />
        <n-select v-model:value="query.status" :options="statusOptions" placeholder="状态" clearable style="width: 120px" />
        <n-button @click="fetchData">搜索</n-button>
      </div>

      <n-data-table
        :columns="columns"
        :data="data"
        :loading="loading"
        :bordered="false"
        :pagination="pagination"
      />
    </div>

    <n-modal v-model:show="showModal" :title="modalTitle" preset="card" style="width: 560px">
      <n-form ref="formRef" :model="form" :rules="rules" label-placement="left" label-width="100px">
        <n-form-item label="标题" path="title">
          <n-input v-model:value="form.title" placeholder="请输入标题" />
        </n-form-item>
        <n-form-item label="描述" path="description">
          <n-input v-model:value="form.description" type="textarea" rows="4" />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch v-model:value="form.status" :checked-value="1" :unchecked-value="0" />
        </n-form-item>
        <n-form-item label="排序">
          <n-input-number v-model:value="form.sort" :min="0" />
        </n-form-item>
      </n-form>
      <template #footer>
        <n-space justify="end">
          <n-button @click="showModal = false">取消</n-button>
          <n-button type="primary" :loading="submitting" @click="handleSubmit">保存</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { h, reactive, ref } from 'vue'
import { useMessage, useDialog } from 'naive-ui'
import type { DataTableColumn, FormInst, FormRules } from 'naive-ui'
import { AddOutline, CreateOutline, TrashOutline } from '@vicons/ionicons5'
import { getBusinessPage, createBusiness, updateBusiness, deleteBusiness } from '@/api/business'
import type { BusinessItem, BusinessQuery } from '@/types'
import { NTag, NButton, NSwitch, NIcon } from 'naive-ui'

const message = useMessage()
const dialog = useDialog()

const data = ref<BusinessItem[]>([])
const loading = ref(false)
const submitting = ref(false)
const showModal = ref(false)
const editingId = ref<number | null>(null)
const modalTitle = ref('新增')

const query = reactive<BusinessQuery>({ page: 1, pageSize: 10, title: undefined, status: undefined })
const statusOptions = [{ label: '启用', value: 1 }, { label: '禁用', value: 0 }]

const pagination = reactive({
  page: 1, pageSize: 10, pageCount: 1, pageSizes: [10, 20, 30, 50],
  onChange: (p: number) => { query.page = p; fetchData() },
  onUpdatePageSize: (s: number) => { query.pageSize = s; query.page = 1; fetchData() },
})

const formRef = ref<FormInst | null>(null)
const form = reactive({ title: '', description: '', status: 1 as 0 | 1, sort: 0 })

const rules: FormRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
}

const columns: DataTableColumn<BusinessItem>[] = [
  { title: 'ID', key: 'id', width: 70 },
  { title: '标题', key: 'title' },
  { title: '描述', key: 'description', ellipsis: { tooltip: true } },
  {
    title: '状态', key: 'status', width: 80,
    render: (row) => h(NTag, { type: row.status === 1 ? 'success' : 'error', size: 'small' }, { default: () => row.status === 1 ? '启用' : '禁用' }),
  },
  { title: '排序', key: 'sort', width: 70 },
  { title: '创建时间', key: 'createTime', width: 170 },
  {
    title: '操作', key: 'actions', width: 140,
    render: (row) => h('div', { style: 'display:flex;gap:8px' }, [
      h(NButton, { size: 'small', text: true, onClick: () => openEditModal(row) }, { default: () => h(NIcon, null, { default: () => h(CreateOutline) }) }),
      h(NButton, { size: 'small', text: true, type: 'error', onClick: () => handleDelete(row.id) }, { default: () => h(NIcon, null, { default: () => h(TrashOutline) }) }),
    ]),
  },
]

async function fetchData() {
  loading.value = true
  try {
    const res = await getBusinessPage(query)
    data.value = res.list
    pagination.pageCount = Math.ceil(res.total / query.pageSize) || 1
  } finally {
    loading.value = false
  }
}

function openAddModal() {
  editingId.value = null; modalTitle.value = '新增'
  form.title = ''; form.description = ''; form.status = 1; form.sort = 0
  showModal.value = true
}

function openEditModal(row: BusinessItem) {
  editingId.value = row.id; modalTitle.value = '编辑'
  Object.assign(form, { title: row.title, description: row.description, status: row.status, sort: row.sort })
  showModal.value = true
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    submitting.value = true
    if (editingId.value) {
      await updateBusiness(editingId.value, form)
      message.success('更新成功')
    } else {
      await createBusiness(form)
      message.success('创建成功')
    }
    showModal.value = false
    fetchData()
  } catch (err: any) {
    message.error(err.message || '操作失败')
  } finally {
    submitting.value = false
  }
}

function handleDelete(id: number) {
  dialog.warning({
    title: '确认删除', content: '确定要删除此项吗？',
    positiveText: '确定', negativeText: '取消',
    onPositiveClick: async () => { await deleteBusiness(id); message.success('删除成功'); fetchData() },
  })
}

fetchData()
</script>
