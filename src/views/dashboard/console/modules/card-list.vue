<template>
  <ElRow :gutter="20" class="flex">
    <ElCol v-for="item in dataList" :key="item.des" :sm="12" :md="6" :lg="6">
      <div class="art-card relative flex flex-col justify-center h-35 px-5 mb-5 max-sm:mb-4">
        <span class="text-g-700 text-sm">{{ item.des }}</span>
        <ArtCountTo class="text-[26px] font-medium mt-2" :target="item.num" :duration="900" />
        <div class="flex-c mt-1">
          <span class="text-xs text-g-600">{{ item.note }}</span>
        </div>
        <div
          class="absolute top-0 bottom-0 right-5 m-auto size-12.5 rounded-xl flex-cc bg-theme/10"
        >
          <ArtSvgIcon :icon="item.icon" class="text-xl text-theme" />
        </div>
      </div>
    </ElCol>
  </ElRow>
</template>

<script setup lang="ts">
  import { fetchVisitStatistics } from '@/api/visit'

  interface CardDataItem {
    des: string
    icon: string
    num: number
    note: string
  }

  const stats = reactive({
    todayVisitors: 0,
    todayPV: 0,
    totalVisitors: 0,
    totalPV: 0
  })

  const dataList = computed<CardDataItem[]>(() => [
    {
      des: '今日访客',
      icon: 'ri:group-line',
      num: stats.todayVisitors,
      note: '今日独立访客'
    },
    {
      des: '今日访问量',
      icon: 'ri:fire-line',
      num: stats.todayPV,
      note: '今日页面访问'
    },
    {
      des: '总访客数',
      icon: 'ri:user-follow-line',
      num: stats.totalVisitors,
      note: '累计独立访客'
    },
    {
      des: '总访问量',
      icon: 'ri:pie-chart-line',
      num: stats.totalPV,
      note: '累计页面访问'
    }
  ])

  const loadStats = async () => {
    const data = await fetchVisitStatistics()
    Object.assign(stats, data)
  }

  onMounted(loadStats)
</script>
