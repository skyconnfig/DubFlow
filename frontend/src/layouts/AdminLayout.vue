<template>
  <n-layout class="admin-layout" has-sider>
    <AppSidebar />
    <n-layout>
      <AppHeader />
      <AppTabs />
      <n-layout-content
        class="main-content"
        :style="{ background: '#F3F4F6' }"
        :native-scrollbar="false"
      >
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue'
import AppHeader from '@/components/AppHeader.vue'
import AppTabs from '@/components/AppTabs.vue'
</script>

<style scoped lang="scss">
.admin-layout {
  height: 100vh;
}

.main-content {
  height: calc(100vh - 56px - 40px);
  overflow-y: auto;
  padding: 0;
}
</style>
