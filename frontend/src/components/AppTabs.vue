<template>
  <div class="app-tabs">
    <div class="tabs-scroll">
      <div
        v-for="tab in tabsStore.tabs"
        :key="tab.path"
        class="tab-item"
        :class="{ active: tabsStore.activePath === tab.path }"
        @click="handleTabClick(tab.path)"
      >
        <span class="tab-title">{{ tab.title }}</span>
        <n-button
          v-if="tab.closable"
          text
          size="tiny"
          class="tab-close"
          @click.stop="tabsStore.removeTab(tab.path)"
        >
          <template #icon><n-icon size="12"><CloseOutline /></n-icon></template>
        </n-button>
      </div>
    </div>
    <n-dropdown trigger="click" :options="contextMenuOptions" @select="handleContextMenu">
      <n-button text size="small" class="tabs-actions">
        <template #icon><n-icon :component="EllipsisVerticalOutline" /></template>
      </n-button>
    </n-dropdown>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useTabsStore } from '@/stores/tabs'
import { CloseOutline, EllipsisVerticalOutline } from '@vicons/ionicons5'

const router = useRouter()
const tabsStore = useTabsStore()

const contextMenuOptions = [
  { label: '关闭其他', key: 'close-others' },
  { label: '关闭全部', key: 'close-all' },
]

function handleTabClick(path: string) {
  tabsStore.setActive(path)
  router.push(path)
}

function handleContextMenu(key: string) {
  if (key === 'close-others') tabsStore.closeOthers(tabsStore.activePath)
  if (key === 'close-all') {
    router.push('/dashboard')
  }
}
</script>

<style scoped lang="scss">
@use 'variables' as *;

.app-tabs {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 8px;
  background: #fff;
  border-bottom: 1px solid $border-color;
  gap: 4px;
}

.tabs-scroll {
  display: flex;
  flex: 1;
  overflow-x: auto;
  gap: 2px;

  &::-webkit-scrollbar {
    height: 0;
  }
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  font-size: 13px;
  color: $text-secondary;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
  transition: all $transition-fast;

  &:hover {
    background: $primary-bg;
    color: $primary-color;
  }

  &.active {
    background: $primary-bg;
    color: $primary-color;
    font-weight: 500;
  }
}

.tab-close {
  opacity: 0;
  transition: opacity $transition-fast;
}

.tab-item:hover .tab-close {
  opacity: 1;
}

.tabs-actions {
  flex-shrink: 0;
  color: $text-secondary;
}
</style>
