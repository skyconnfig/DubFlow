<template>
  <div class="login-wrapper">
    <!-- 左侧：展示区域 -->
    <div class="login-banner">
      <div class="banner-content">
        <div class="banner-logo">
          <svg viewBox="0 0 32 32" width="48" height="48" fill="none">
            <rect width="32" height="32" rx="8" fill="#18A058" />
            <path d="M9 16l5 5 9-9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <h1 class="banner-title">DubFlow Admin</h1>
        <p class="banner-desc">视频配音翻译管理平台<br />一站式处理视频下载、翻译、配音、上传</p>
      </div>
    </div>

    <!-- 右侧：登录表单 -->
    <div class="login-form-wrapper">
      <div class="login-form-container">
        <h2 class="form-title">欢迎回来</h2>
        <p class="form-subtitle">请登录您的账号</p>

        <n-form ref="formRef" :model="form" :rules="rules" size="large" @keyup.enter="handleLogin">
          <n-form-item label="用户名" path="username">
            <n-input v-model:value="form.username" placeholder="请输入用户名" />
          </n-form-item>
          <n-form-item label="密码" path="password">
            <n-input
              v-model:value="form.password"
              type="password"
              show-password-on="click"
              placeholder="请输入密码"
            />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" block :loading="loading" @click="handleLogin">
              登 录
            </n-button>
          </n-form-item>
        </n-form>

        <div class="login-footer">
          <span>DubFlow v1.0.0</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { FormInst, FormRules } from 'naive-ui'
import { useMessage } from 'naive-ui'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const message = useMessage()

const formRef = ref<FormInst | null>(null)
const loading = ref(false)

const form = reactive({
  username: 'admin',
  password: 'admin123',
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

async function handleLogin() {
  try {
    await formRef.value?.validate()
    loading.value = true
    await authStore.login(form.username, form.password)
    message.success('登录成功')
    const redirect = (route.query.redirect as string) || '/dashboard'
    router.push(redirect)
  } catch (err: any) {
    message.error(err.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
@use 'variables' as *;

.login-wrapper {
  display: flex;
  height: 100vh;
}

// ---- 左侧展示 ----
.login-banner {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #111827 0%, #1f2937 50%, #111827 100%);
  color: #fff;
}

.banner-content {
  text-align: center;
  padding: 40px;
}

.banner-logo {
  margin-bottom: 24px;
}

.banner-title {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 16px;
}

.banner-desc {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.8;
}

// ---- 右侧表单 ----
.login-form-wrapper {
  width: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}

.login-form-container {
  width: 360px;
}

.form-title {
  font-size: 28px;
  font-weight: 700;
  color: $text-base;
  margin-bottom: 8px;
}

.form-subtitle {
  color: $text-secondary;
  margin-bottom: 32px;
}

.login-footer {
  text-align: center;
  margin-top: 24px;
  color: $text-muted;
  font-size: 12px;
}
</style>
