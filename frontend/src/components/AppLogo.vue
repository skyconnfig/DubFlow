<template>
  <div class="logo" :class="{ collapsed }">
    <div class="logo-icon">
      <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
        <rect width="32" height="32" rx="8" fill="#18A058" />
        <path
          d="M9 16l5 5 9-9"
          stroke="#fff"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
    <span v-show="!collapsed" class="logo-text">DubFlow</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ collapsed: boolean }>()
</script>

<style scoped lang="scss">
.logo {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  &.collapsed {
    justify-content: center;
    padding: 0 8px;
  }
}

.logo-icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

.logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
}
</style>
