<template>
  <div class="page-container">
    <div class="page-card">
      <div class="page-header">
        <h2>菜单管理</h2>
        <n-button type="primary" @click="openAddModal(0)">
          <template #icon><n-icon :component="AddOutline" /></template>
          新增菜单
        </n-button>
      </div>

      <n-data-table
        :columns="columns"
        :data="data"
        :loading="loading"
        :bordered="false"
        :row-key="(row: any) => row.id"
      />
    </div>

    <n-modal v-model:show="showModal" :title="modalTitle" preset="card" style="width: 520px">
      <n-form ref="formRef" :model="form" :rules="rules" label-placement="left" label-width="100px">
        <n-form-item label="父级菜单">
          <n-tree-select
            :data="data"
            :default-value="form.parentId"
            placeholder="顶级菜单"
            key-field="id"
            label-field="name"
            @update:value="form.parentId = $event || 0"
          />
        </n-form-item>
        <n-form-item label="菜单名称" path="name">
          <n-input v-model:value="form.name" placeholder="例如: 用户管理" />
        </n-form-item>
        <n-form-item label="路由路径" path="path">
          <n-input v-model:value="form.path" placeholder="例如: /user" />
        </n-form-item>
        <n-form-item label="图标">
          <n-input v-model:value="form.icon" placeholder="图标名称" />
        </n-form-item>
        <n-form-item label="类型" path="type">
          <n-radio-group v-model:value="form.type">
            <n-radio value="dir">目录</n-radio>
            <n-radio value="menu">菜单</n-radio>
            <n-radio value="button">按钮</n-radio>
          </n-radio-group>
        </n-form-item>
        <n-form-item label="权限标识" v-if="form.type === 'button'">
          <n-input v-model:value="form.permission" placeholder="例如: user:create" />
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
import { getMenuTree, createMenu, updateMenu, deleteMenu } from '@/api/menu'
import type { MenuInfo } from '@/types'
import { NButton, NTag, NIcon } from 'naive-ui'

const message = useMessage()
const dialog = useDialog()

const data = ref<MenuInfo[]>([])
const loading = ref(false)
const submitting = ref(false)
const showModal = ref(false)
const editingId = ref<number | null>(null)
const modalTitle = ref('新增菜单')

const formRef = ref<FormInst | null>(null)
const form = reactive({
  parentId: 0, name: '', path: '', icon: '', type: 'menu' as 'dir' | 'menu' | 'button',
  permission: '', sort: 0,
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
  path: [{ required: true, message: '请输入路由路径', trigger: 'blur' }],
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
}

const typeColors: Record<string, 'info' | 'success' | 'warning'> = {
  dir: 'info', menu: 'success', button: 'warning',
}
const typeLabels: Record<string, string> = { dir: '目录', menu: '菜单', button: '按钮' }

const columns: DataTableColumn<MenuInfo>[] = [
  { title: '名称', key: 'name', width: 200 },
  { title: '路径', key: 'path' },
  { title: '图标', key: 'icon', width: 100 },
  {
    title: '类型', key: 'type', width: 80,
    render: (row) => h(NTag, { type: typeColors[row.type], size: 'small' }, { default: () => typeLabels[row.type] }),
  },
  { title: '权限标识', key: 'permission' },
  { title: '排序', key: 'sort', width: 70 },
  {
    title: '操作', key: 'actions', width: 140,
    render: (row) => h('div', { style: 'display:flex;gap:8px' }, [
      h(NButton, { size: 'small', text: true, onClick: () => openAddModal(row.id) }, { default: () => h('span', { style: 'font-size:12px' }, '添加子级') }),
      h(NButton, { size: 'small', text: true, onClick: () => openEditModal(row) }, { default: () => h(NIcon, null, { default: () => h(CreateOutline) }) }),
      h(NButton, { size: 'small', text: true, type: 'error', onClick: () => handleDelete(row.id) }, { default: () => h(NIcon, null, { default: () => h(TrashOutline) }) }),
    ]),
  },
]

async function fetchData() {
  loading.value = true
  try {
    const res = await getMenuTree()
    data.value = res.data
  } finally {
    loading.value = false
  }
}

function openAddModal(parentId: number) {
  editingId.value = null
  modalTitle.value = '新增菜单'
  form.parentId = parentId
  form.name = ''; form.path = ''; form.icon = ''; form.type = 'menu'; form.permission = ''; form.sort = 0
  showModal.value = true
}

function openEditModal(row: MenuInfo) {
  editingId.value = row.id
  modalTitle.value = '编辑菜单'
  Object.assign(form, {
    parentId: row.parentId, name: row.name, path: row.path, icon: row.icon || '',
    type: row.type, permission: row.permission || '', sort: row.sort || 0,
  })
  showModal.value = true
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    submitting.value = true
    if (editingId.value) {
      await updateMenu(editingId.value, form)
      message.success('更新成功')
    } else {
      await createMenu(form)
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
    title: '确认删除', content: '确定要删除该菜单吗？子菜单将一并删除。',
    positiveText: '确定', negativeText: '取消',
    onPositiveClick: async () => { await deleteMenu(id); message.success('删除成功'); fetchData() },
  })
}

fetchData()
</script>
