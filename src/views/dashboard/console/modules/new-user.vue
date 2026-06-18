<template>
  <div class="art-card p-5 h-128 overflow-hidden mb-5 max-sm:mb-4">
    <div class="art-card-header">
      <div class="title">
        <h4>新用户</h4>
        <p>近7天注册<span class="text-success">{{ total }}</span></p>
      </div>
    </div>
    <ArtTable
      class="w-full"
      :data="tableData"
      style="width: 100%"
      size="large"
      :border="false"
      :stripe="false"
      :header-cell-style="{ background: 'transparent' }"
    >
      <template #default>
        <ElTableColumn label="日期" prop="date" />
        <ElTableColumn label="注册数" prop="count" />
        <ElTableColumn label="趋势" width="240">
          <template #default="scope">
            <ElProgress
              :percentage="scope.row.pro"
              color="var(--art-primary)"
              :stroke-width="4"
              :aria-label="`${scope.row.date}注册趋势: ${scope.row.pro}%`"
            />
          </template>
        </ElTableColumn>
      </template>
    </ArtTable>
  </div>
</template>

<script setup lang="ts">
  import { fetchNewUserStatistics } from '@/api/system-config'

  interface UserTableItem {
    date: string
    count: number
    pro: number
  }

  const ANIMATION_DELAY = 100

  const tableData = ref<UserTableItem[]>([])
  const total = computed(() => tableData.value.reduce((sum, item) => sum + item.count, 0))

  const loadData = async () => {
    const data = await fetchNewUserStatistics()
    const max = Math.max(...Object.values(data || {}), 1)

    tableData.value = Object.entries(data || {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({
        date,
        count,
        pro: 0
      }))

    setTimeout(() => {
      tableData.value.forEach((item) => {
        item.pro = Math.round((item.count / max) * 100)
      })
    }, ANIMATION_DELAY)
  }

  onMounted(() => {
    loadData()
  })
</script>

<style lang="scss" scoped>
  .art-card {
    :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
      color: var(--el-color-primary) !important;
      background: transparent !important;
    }
  }
</style>
