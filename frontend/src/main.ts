import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from '@/router'
import naive from 'naive-ui'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(naive) // 全量注册 Naive UI 组件（含 NConfigProvider 等）
app.mount('#app')
