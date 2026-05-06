<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>用户管理</h2>
        <n-button type="primary" @click="openAddModal">
          <template #icon><n-icon :component="AddOutline" /></template>
          新增用户
        </n-button>
      </div>

      <!-- 搜索栏 -->
      <div class="search-bar">
        <n-input v-model:value="query.username" placeholder="用户名" clearable style="width: 200px" />
        <n-select
          v-model:value="query.status"
          :options="statusOptions"
          placeholder="状态"
          clearable
          style="width: 120px"
        />
        <n-button @click="fetchData">搜索</n-button>
      </div>

      <!-- 表格 -->
      <n-data-table
        :columns="columns"
        :data="data"
        :loading="loading"
        :pagination="pagination"
        :bordered="false"
        @update:page="onPageChange"
      />
    </div>

    <!-- 新增/编辑弹窗 -->
    <n-modal v-model:show="showModal" :title="modalTitle" preset="card" style="width: 560px">
      <n-form ref="formRef" :model="form" :rules="rules" label-placement="left" label-width="100px">
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="form.username" placeholder="请输入用户名" />
        </n-form-item>
        <n-form-item label="昵称" path="nickname">
          <n-input v-model:value="form.nickname" placeholder="请输入昵称" />
        </n-form-item>
        <n-form-item label="邮箱" path="email">
          <n-input v-model:value="form.email" placeholder="请输入邮箱" />
        </n-form-item>
        <n-form-item label="密码" path="password">
          <n-input v-model:value="form.password" type="password" placeholder="留空则不修改" />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch v-model:value="form.status" :checked-value="1" :unchecked-value="0" />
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
import { getUserPage, createUser, updateUser, deleteUser } from '@/api/user'
import type { UserInfo, UserQuery, UserForm } from '@/types'
import { NTag, NButton, NSwitch, NIcon } from 'naive-ui'

const message = useMessage()
const dialog = useDialog()

// ---- 数据 ----
const data = ref<UserInfo[]>([])
const loading = ref(false)
const submitting = ref(false)
const showModal = ref(false)
const editingId = ref<number | null>(null)
const modalTitle = ref('新增用户')

const query = reactive<UserQuery>({
  page: 1,
  pageSize: 10,
  username: undefined,
  status: undefined,
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  pageCount: 1,
  showSizePicker: true,
  pageSizes: [10, 20, 30, 50],
  onChange: (page: number) => { query.page = page; fetchData() },
  onUpdatePageSize: (size: number) => { query.pageSize = size; query.page = 1; fetchData() },
})

const statusOptions = [
  { label: '启用', value: 1 },
  { label: '禁用', value: 0 },
]

// ---- 表单 ----
const formRef = ref<FormInst | null>(null)
const form = reactive<UserForm>({
  username: '',
  nickname: '',
  email: '',
  password: '',
  status: 1,
  roleIds: [],
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
}

// ---- 表格列 ----
const columns: DataTableColumn<UserInfo>[] = [
  { title: 'ID', key: 'id', width: 70 },
  { title: '用户名', key: 'username', width: 120 },
  { title: '昵称', key: 'nickname', width: 120 },
  { title: '邮箱', key: 'email', ellipsis: { tooltip: true } },
  {
    title: '状态', key: 'status', width: 80,
    render: (row) => h(NTag, { type: row.status === 1 ? 'success' : 'error', size: 'small' }, { default: () => row.status === 1 ? '启用' : '禁用' }),
  },
  { title: '创建时间', key: 'createTime', width: 170 },
  {
    title: '操作', key: 'actions', width: 140,
    render: (row) => h('div', { style: 'display:flex;gap:8px' }, [
      h(NButton, { size: 'small', text: true, onClick: () => openEditModal(row) }, { default: () => h(NIcon, null, { default: () => h(CreateOutline) }) }),
      h(NButton, { size: 'small', text: true, type: 'error', onClick: () => handleDelete(row.id) }, { default: () => h(NIcon, null, { default: () => h(TrashOutline) }) }),
    ]),
  },
]

// ---- 方法 ----
async function fetchData() {
  loading.value = true
  try {
    const res = await getUserPage(query)
    data.value = res.list
    pagination.page = res.page || query.page
    pagination.pageCount = Math.ceil(res.total / query.pageSize) || 1
  } finally {
    loading.value = false
  }
}

function openAddModal() {
  editingId.value = null
  modalTitle.value = '新增用户'
  form.username = ''
  form.nickname = ''
  form.email = ''
  form.password = ''
  form.status = 1
  form.roleIds = []
  showModal.value = true
}

function openEditModal(row: UserInfo) {
  editingId.value = row.id
  modalTitle.value = '编辑用户'
  form.username = row.username
  form.nickname = row.nickname
  form.email = row.email || ''
  form.password = ''
  form.status = row.status
  form.roleIds = row.roleIds || []
  showModal.value = true
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    submitting.value = true
    if (editingId.value) {
      await updateUser(editingId.value, form)
      message.success('更新成功')
    } else {
      await createUser(form)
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
    title: '确认删除',
    content: '确定要删除该用户吗？此操作不可恢复。',
    positiveText: '确定',
    negativeText: '取消',
    onPositiveClick: async () => {
      try {
        await deleteUser(id)
        message.success('删除成功')
        fetchData()
      } catch (err: any) {
        message.error(err.message || '删除失败')
      }
    },
  })
}

function onPageChange(page: number) {
  query.page = page
  fetchData()
}

fetchData()
</script>
