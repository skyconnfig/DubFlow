<template>
  <div class="data-screen">
    <!-- 顶部标题 -->
    <div class="screen-header">
      <div class="header-line left-line"></div>
      <h1 class="header-title">DubFlow 运营数据大屏</h1>
      <div class="header-line right-line"></div>
    </div>

    <div class="screen-body">
      <!-- 核心指标 -->
      <div class="metrics-row">
        <div class="metric-card">
          <div class="metric-icon users">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
          </div>
          <div class="metric-info">
            <span class="metric-label">总用户数</span>
            <span class="metric-value">
              <n-number-animation :from="0" :to="totalUsers" :duration="1500" />
            </span>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon videos">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </div>
          <div class="metric-info">
            <span class="metric-label">视频总数</span>
            <span class="metric-value">
              <n-number-animation :from="0" :to="totalVideos" :duration="1500" />
            </span>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon uploads">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <div class="metric-info">
            <span class="metric-label">今日上传</span>
            <span class="metric-value">
              <n-number-animation :from="0" :to="todayUploads" :duration="1500" />
            </span>
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-icon active">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div class="metric-info">
            <span class="metric-label">活跃用户</span>
            <span class="metric-value">
              <n-number-animation :from="0" :to="activeUsers" :duration="1500" />
            </span>
          </div>
        </div>
      </div>

      <!-- 图表行 -->
      <div class="charts-row">
        <div class="chart-card chart-card-wide">
          <h3 class="chart-title">视频处理趋势</h3>
          <LineChart />
        </div>
        <div class="chart-card">
          <h3 class="chart-title">视频分类</h3>
          <PieChart />
        </div>
      </div>

      <!-- 系统状态 -->
      <div class="system-row">
        <div class="chart-card">
          <h3 class="chart-title">系统负载</h3>
          <GaugeChart :value="cpuUsage" title="CPU" />
        </div>
        <div class="chart-card">
          <h3 class="chart-title">内存使用</h3>
          <GaugeChart :value="memoryUsage" title="内存" />
        </div>
        <div class="chart-card">
          <h3 class="chart-title">磁盘使用</h3>
          <GaugeChart :value="diskUsage" title="磁盘" />
        </div>
        <div class="chart-card">
          <h3 class="chart-title">运行时长</h3>
          <div class="uptime-display">
            <div class="uptime-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#18A058" stroke-width="1.5">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div class="uptime-value">{{ uptime }}</div>
            <div class="uptime-label">持续运行</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import LineChart from './LineChart.vue'
import PieChart from './PieChart.vue'
import GaugeChart from './GaugeChart.vue'

const totalUsers = ref(0)
const totalVideos = ref(0)
const todayUploads = ref(0)
const activeUsers = ref(0)
const cpuUsage = ref(0)
const memoryUsage = ref(0)
const diskUsage = ref(0)
const uptime = ref('00:00:00')

onMounted(() => {
  // 模拟数据加载
  setTimeout(() => {
    totalUsers.value = 1286
    totalVideos.value = 3542
    todayUploads.value = 28
    activeUsers.value = 156
    cpuUsage.value = 42
    memoryUsage.value = 67
    diskUsage.value = 53
    uptime.value = '12d 08:32:15'
  }, 300)
})
</script>

<style scoped lang="scss">
@use 'variables' as *;

.data-screen {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  color: #fff;
  padding: 24px;
  min-height: 100%;
  border-radius: $border-radius;
}

.screen-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-bottom: 32px;

  .header-line {
    width: 120px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(24, 160, 88, 0.6), transparent);

    &.left-line { background: linear-gradient(90deg, transparent, rgba(24, 160, 88, 0.6)); }
    &.right-line { background: linear-gradient(90deg, rgba(24, 160, 88, 0.6), transparent); }
  }

  .header-title {
    font-size: 28px;
    font-weight: 700;
    background: linear-gradient(90deg, #18A058, #36AD6A);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: 4px;
  }
}

.screen-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

// 指标卡
.metrics-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.metric-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  backdrop-filter: blur(10px);
}

.metric-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.users { background: rgba(24, 160, 88, 0.15); color: #18A058; }
  &.videos { background: rgba(59, 130, 246, 0.15); color: #3B82F6; }
  &.uploads { background: rgba(245, 158, 11, 0.15); color: #F59E0B; }
  &.active { background: rgba(239, 68, 68, 0.15); color: #EF4444; }
}

.metric-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.metric-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}

.metric-value {
  font-size: 28px;
  font-weight: 700;
}

// 图表行
.charts-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
}

.chart-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 16px;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 12px;
}

// 系统状态
.system-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.uptime-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 0;
  gap: 8px;
}

.uptime-value {
  font-size: 20px;
  font-weight: 700;
  color: #18A058;
  font-family: 'Courier New', monospace;
}

.uptime-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
}
</style>
