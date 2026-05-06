<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <n-grid :cols="4" :x-gap="16" :y-gap="16">
      <n-grid-item>
        <n-card class="stat-card" content-style="padding: 20px">
          <div class="stat-body">
            <div class="stat-icon green">
              <n-icon :component="PeopleOutline" size="28" />
            </div>
            <div class="stat-info">
              <span class="stat-label">总用户数</span>
              <span class="stat-value">
                <n-number-animation :from="0" :to="1286" :duration="1500" />
              </span>
              <span class="stat-trend up">↑ 12%</span>
            </div>
          </div>
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card class="stat-card" content-style="padding: 20px">
          <div class="stat-body">
            <div class="stat-icon blue">
              <n-icon :component="CloudUploadOutline" size="28" />
            </div>
            <div class="stat-info">
              <span class="stat-label">视频总数</span>
              <span class="stat-value">
                <n-number-animation :from="0" :to="3542" :duration="1500" />
              </span>
              <span class="stat-trend up">↑ 8%</span>
            </div>
          </div>
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card class="stat-card" content-style="padding: 20px">
          <div class="stat-body">
            <div class="stat-icon orange">
              <n-icon :component="TrendingUpOutline" size="28" />
            </div>
            <div class="stat-info">
              <span class="stat-label">今日上传</span>
              <span class="stat-value">
                <n-number-animation :from="0" :to="28" :duration="1500" />
              </span>
              <span class="stat-trend up">↑ 5%</span>
            </div>
          </div>
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card class="stat-card" content-style="padding: 20px">
          <div class="stat-body">
            <div class="stat-icon red">
              <n-icon :component="EarthOutline" size="28" />
            </div>
            <div class="stat-info">
              <span class="stat-label">活跃用户</span>
              <span class="stat-value">
                <n-number-animation :from="0" :to="156" :duration="1500" />
              </span>
              <span class="stat-trend down">↓ 3%</span>
            </div>
          </div>
        </n-card>
      </n-grid-item>
    </n-grid>

    <!-- 图表区域 -->
    <n-grid :cols="2" :x-gap="16" :y-gap="16" style="margin-top: 16px">
      <n-grid-item>
        <n-card title="趋势分析" :bordered="false" class="chart-card">
          <LineChart />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card title="每日数据处理量" :bordered="false" class="chart-card">
          <BarChart />
        </n-card>
      </n-grid-item>
    </n-grid>

    <n-grid :cols="2" :x-gap="16" :y-gap="16" style="margin-top: 16px">
      <n-grid-item>
        <n-card title="内容分类占比" :bordered="false" class="chart-card">
          <PieChart />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card title="系统健康度" :bordered="false" class="chart-card">
          <GaugeChart :value="68" title="综合评分" />
        </n-card>
      </n-grid-item>
    </n-grid>

    <!-- 数据大屏切换 -->
    <n-card :bordered="false" class="chart-card" style="margin-top: 16px">
      <template #header>
        <div class="screen-header-btn">
          <span>运营数据大屏</span>
          <n-button size="small" @click="showDataScreen = !showDataScreen">
            {{ showDataScreen ? '收起大屏' : '展开大屏' }}
          </n-button>
        </div>
      </template>
      <div v-if="showDataScreen">
        <DataScreen />
      </div>
      <n-empty v-else description="点击「展开大屏」查看全屏数据看板" />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  PeopleOutline,
  CloudUploadOutline,
  TrendingUpOutline,
  EarthOutline,
} from '@vicons/ionicons5'
import LineChart from './components/LineChart.vue'
import BarChart from './components/BarChart.vue'
import PieChart from './components/PieChart.vue'
import GaugeChart from './components/GaugeChart.vue'
import DataScreen from './components/DataScreen.vue'

const showDataScreen = ref(false)
</script>

<style scoped lang="scss">
@use 'variables' as *;

.dashboard {
  padding: 16px;
}

.stat-card {
  border-radius: $border-radius;
}

.stat-body {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.green { background: rgba(24, 160, 88, 0.1); color: $primary-color; }
  &.blue { background: rgba(59, 130, 246, 0.1); color: $info; }
  &.orange { background: rgba(245, 158, 11, 0.1); color: $warning; }
  &.red { background: rgba(239, 68, 68, 0.1); color: $error; }
}

.stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-label {
  font-size: 13px;
  color: $text-secondary;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: $text-base;
}

.stat-trend {
  font-size: 12px;

  &.up { color: $success; }
  &.down { color: $error; }
}

.chart-card {
  border-radius: $border-radius;
}

.screen-header-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
