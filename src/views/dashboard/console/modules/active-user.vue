<template>
  <div class="art-card h-105 p-4 box-border mb-5 max-sm:mb-4">
    <ArtBarChart
      class="box-border p-2"
      barWidth="42%"
      height="13.7rem"
      :showAxisLine="false"
      :loading="loading"
      :data="chartData"
      :xAxisData="xAxisLabels"
    />

    <div class="ml-1">
      <h3 class="mt-5 text-lg font-medium">小时访问量</h3>
      <p class="mt-1 text-sm">今日访问趋势</p>
      <p class="mt-1 text-sm text-g-500">
        {{ chartTip }}
      </p>
    </div>

    <div class="visit-stat-grid mt-2">
      <div v-for="item in list" :key="item.name" class="visit-stat-item">
        <p class="text-2xl text-g-900">{{ item.num }}</p>
        <p class="text-xs text-g-500">{{ item.name }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { fetchVisitStatistics } from '@/api/visit'

  interface VisitStatItem {
    name: string
    num: string
  }

  const HOUR_COUNT = 24

  const loading = ref(false)
  const hourlyReady = ref(false)
  const chartData = ref<number[]>(Array.from({ length: HOUR_COUNT }, () => 0))
  const xAxisLabels = Array.from({ length: HOUR_COUNT }, (_, hour) => `${hour}时`)

  const stats = reactive({
    todayVisitors: 0,
    todayPV: 0,
    totalVisitors: 0,
    totalPV: 0
  })

  const formatNumber = (value: number) => Number(value || 0).toLocaleString()

  const normalizeHour = (key: string) => {
    const hour = Number.parseInt(key.match(/\d{1,2}/)?.[0] || '', 10)
    return Number.isInteger(hour) && hour >= 0 && hour < HOUR_COUNT ? hour : -1
  }

  const normalizeHourlyData = (data?: Record<string, number>) => {
    const values = Array.from({ length: HOUR_COUNT }, () => 0)
    const entries = Object.entries(data || {})

    entries.forEach(([key, value]) => {
      const hour = normalizeHour(key)
      if (hour !== -1) {
        values[hour] = Number(value || 0)
      }
    })

    return {
      values,
      hasData: entries.length > 0
    }
  }

  const chartTip = computed(() =>
    hourlyReady.value ? '按小时展示今日访客变化' : '后端暂未返回小时统计，仅展示实时汇总'
  )

  const list = computed<VisitStatItem[]>(() => [
    { name: '今日访客', num: formatNumber(stats.todayVisitors) },
    { name: '今日PV', num: formatNumber(stats.todayPV) },
    { name: '总访客', num: formatNumber(stats.totalVisitors) },
    { name: '总PV', num: formatNumber(stats.totalPV) }
  ])

  const loadStats = async () => {
    loading.value = true

    try {
      const data = await fetchVisitStatistics()
      const hourly = normalizeHourlyData(data.hourlyVisitors || data.hourlyPV)

      Object.assign(stats, {
        todayVisitors: Number(data.todayVisitors || 0),
        todayPV: Number(data.todayPV || 0),
        totalVisitors: Number(data.totalVisitors || 0),
        totalPV: Number(data.totalPV || 0)
      })

      chartData.value = hourly.values
      hourlyReady.value = hourly.hasData
    } finally {
      loading.value = false
    }
  }

  onMounted(loadStats)
</script>

<style scoped lang="scss">
  .visit-stat-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  }

  .visit-stat-item {
    min-width: 0;
  }
</style>
