<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = withDefaults(defineProps<{
  data?: { date: string; value: number }[]
  title?: string
  color?: string
}>(), {
  title: '趋势分析',
  color: '#18A058',
})

const chartRef = ref<HTMLDivElement>()
let chartInstance: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value)

  const defaultData = [
    { date: '05/01', value: 120 },
    { date: '05/02', value: 200 },
    { date: '05/03', value: 150 },
    { date: '05/04', value: 80 },
    { date: '05/05', value: 70 },
    { date: '05/06', value: 110 },
    { date: '05/07', value: 130 },
  ]

  const chartData = props.data || defaultData

  chartInstance.setOption({
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: chartData.map((d) => d.date),
      axisLine: { lineStyle: { color: '#E5E7EB' } },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#F3F4F6' } },
    },
    series: [
      {
        type: 'line',
        data: chartData.map((d) => d.value),
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 3, color: props.color },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: props.color + '40' },
            { offset: 1, color: props.color + '05' },
          ]),
        },
        itemStyle: { color: props.color },
      },
    ],
  })
}

function handleResize() {
  chartInstance?.resize()
}

watch(() => props.data, () => initChart())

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
.chart-container {
  width: 100%;
  height: 300px;
}
</style>
