<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>角色管理</h2>
        <n-button type="primary" @click="openAddModal">
          <template #icon><n-icon :component="AddOutline" /></template>
          新增角色
        </n-button>
      </div>

      <n-data-table
        :columns="columns"
        :data="data"
        :loading="loading"
        :bordered="false"
        :pagination="pagination"
      />
    </div>

    <n-modal v-model:show="showModal" :title="modalTitle" preset="card" style="width: 520px">
      <n-form ref="formRef" :model="form" :rules="rules" label-placement="left" label-width="100px">
        <n-form-item label="角色名称" path="name">
          <n-input v-model:value="form.name" placeholder="请输入角色名称" />
        </n-form-item>
        <n-form-item label="角色编码" path="code">
          <n-input v-model:value="form.code" placeholder="例如: admin" />
        </n-form-item>
        <n-form-item label="描述" path="description">
          <n-input v-model:value="form.description" type="textarea" rows="3" />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-switch v-model:value="form.status" :checked-value="1" :unchecked-value="0" />
        </n-form-item>
        <n-form-item label="菜单权限">
          <n-tree
            :data="menuTreeData"
            checkable
            cascade
            default-expand-all
            :checked-keys="form.menuIds"
            @update:checked-keys="form.menuIds = $event"
          />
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
import { getRolePage, createRole, updateRole, deleteRole } from '@/api/role'
import { getMenuTree } from '@/api/menu'
import type { RoleInfo, MenuInfo } from '@/types'
import { NTag, NButton, NIcon } from 'naive-ui'

const message = useMessage()
const dialog = useDialog()

const data = ref<RoleInfo[]>([])
const loading = ref(false)
const submitting = ref(false)
const showModal = ref(false)
const editingId = ref<number | null>(null)
const modalTitle = ref('新增角色')
const menuTreeData = ref<any[]>([])

const query = reactive({ page: 1, pageSize: 10, name: undefined as string | undefined })

const pagination = reactive({
  page: 1, pageSize: 10, pageCount: 1, pageSizes: [10, 20, 30, 50],
  onChange: (p: number) => { query.page = p; fetchData() },
  onUpdatePageSize: (s: number) => { query.pageSize = s; query.page = 1; fetchData() },
})

const formRef = ref<FormInst | null>(null)
const form = reactive({
  name: '', code: '', description: '', status: 1 as 0 | 1, menuIds: [] as number[],
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色编码', trigger: 'blur' }],
}

const columns: DataTableColumn<RoleInfo>[] = [
  { title: 'ID', key: 'id', width: 70 },
  { title: '角色名称', key: 'name' },
  { title: '角色编码', key: 'code' },
  { title: '描述', key: 'description', ellipsis: { tooltip: true } },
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

async function fetchMenuTree() {
  try {
    const res = await getMenuTree()
    menuTreeData.value = res.data.map(formatMenuNode)
  } catch {
    menuTreeData.value = []
  }
}

function formatMenuNode(menu: MenuInfo): any {
  return {
    key: menu.id,
    label: menu.name,
    children: menu.children?.map(formatMenuNode),
  }
}

async function fetchData() {
  loading.value = true
  try {
    const res = await getRolePage(query)
    data.value = res.list
    pagination.pageCount = Math.ceil(res.total / query.pageSize) || 1
  } finally {
    loading.value = false
  }
}

function openAddModal() {
  editingId.value = null
  modalTitle.value = '新增角色'
  form.name = ''; form.code = ''; form.description = ''; form.status = 1; form.menuIds = []
  showModal.value = true
}

function openEditModal(row: RoleInfo) {
  editingId.value = row.id
  modalTitle.value = '编辑角色'
  Object.assign(form, { name: row.name, code: row.code, description: row.description, status: row.status, menuIds: row.menuIds || [] })
  showModal.value = true
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    submitting.value = true
    if (editingId.value) {
      await updateRole(editingId.value, form)
      message.success('更新成功')
    } else {
      await createRole(form)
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
    title: '确认删除', content: '确定要删除该角色吗？',
    positiveText: '确定', negativeText: '取消',
    onPositiveClick: async () => { await deleteRole(id); message.success('删除成功'); fetchData() },
  })
}

fetchMenuTree()
fetchData()
</script>
