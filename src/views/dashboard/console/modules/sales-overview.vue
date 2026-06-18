<template>
  <div class="art-card h-105 p-5 mb-5 max-sm:mb-4">
    <div class="art-card-header">
      <div class="title">
        <h4>访问量</h4>
        <p>近 {{ xAxisData.length }} 天访客趋势</p>
      </div>
    </div>
    <ArtLineChart
      height="calc(100% - 56px)"
      :data="chartData"
      :xAxisData="xAxisData"
      :showAreaColor="true"
      :showAxisLine="false"
    />
  </div>
</template>

<script setup lang="ts">
  import { fetchVisitStatistics } from '@/api/visit'

  const chartData = ref<number[]>([])
  const xAxisData = ref<string[]>([])

  const loadStats = async () => {
    const data = await fetchVisitStatistics()
    const entries = Object.entries(data.dailyVisitors || {})

    xAxisData.value = entries.map(([date]) => date.slice(5))
    chartData.value = entries.map(([, value]) => Number(value || 0))
  }

  onMounted(loadStats)
</script>
