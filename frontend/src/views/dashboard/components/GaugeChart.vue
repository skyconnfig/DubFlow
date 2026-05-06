<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const props = withDefaults(defineProps<{
  value?: number
  title?: string
}>(), {
  value: 68,
  title: '系统负载',
})

const chartRef = ref<HTMLDivElement>()
let chartInstance: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value)

  chartInstance.setOption({
    series: [
      {
        type: 'gauge',
        startAngle: 220,
        endAngle: -40,
        center: ['50%', '55%'],
        radius: '90%',
        min: 0,
        max: 100,
        splitNumber: 5,
        progress: {
          show: true,
          width: 12,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 1, y2: 0,
              colorStops: [
                { offset: 0, color: '#F59E0B' },
                { offset: 0.5, color: '#18A058' },
                { offset: 1, color: '#36AD6A' },
              ],
            },
          },
        },
        axisLine: {
          lineStyle: { width: 12, color: [[1, '#E5E7EB']] },
        },
        axisTick: { show: false },
        splitLine: { length: 8, lineStyle: { width: 2 } },
        axisLabel: { distance: 20, color: '#6B7280', fontSize: 11 },
        pointer: { width: 4, length: '60%' },
        detail: {
          valueAnimation: true,
          fontSize: 28,
          fontWeight: 700,
          color: '#1F2937',
          offsetCenter: [0, '50%'],
          formatter: '{value}%',
        },
        data: [{ value: props.value, name: props.title }],
      },
    ],
  })
}

function handleResize() { chartInstance?.resize() }

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})
</script>

<style scoped lang="scss">
.chart-container { width: 100%; height: 280px; }
</style>
