<!-- 租户切换组件 -->
<template>
  <ElDropdown trigger="click" @command="handleCommand">
    <div class="tenant-switch-trigger">
      <ArtSvgIcon icon="solar:buildings-2-bold-duotone" class="text-lg" />
      <span class="ml-2">{{ currentTenantName }}</span>
      <ArtSvgIcon icon="solar:alt-arrow-down-linear" class="ml-1" />
    </div>
    <template #dropdown>
      <ElDropdownMenu>
        <div class="tenant-dropdown-header">
          <span class="text-sm text-g-600">当前租户</span>
        </div>
        <ElDropdownItem
          v-for="tenant in tenantList"
          :key="tenant.enterpriseId"
          :command="String(tenant.enterpriseId)"
          :disabled="String(tenant.enterpriseId) === currentTenantId"
        >
          <div class="tenant-item">
            <div class="tenant-item-main">
              <div class="flex items-center">
                <span class="tenant-name">{{ tenant.enterpriseName }}</span>
                <ElTag
                  v-if="String(tenant.enterpriseId) === currentTenantId"
                  size="small"
                  type="success"
                  class="ml-2"
                >
                  当前
                </ElTag>
              </div>
              <div class="tenant-info">
                <span class="text-xs text-g-500">{{ tenant.creditCode || '暂无信用代码' }}</span>
                <ElTag size="small" :type="getStatusTag(tenant.status)" class="ml-2">
                  {{ getStatusLabel(tenant.status) }}
                </ElTag>
              </div>
            </div>
          </div>
        </ElDropdownItem>
        <ElDropdownItem divided v-if="hasManagePermission" command="manage">
          <ArtSvgIcon icon="solar:settings-linear" class="mr-2" />
          管理租户
        </ElDropdownItem>
      </ElDropdownMenu>
    </template>
  </ElDropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTenantStore } from '@/store/modules/tenant'
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

defineOptions({ name: 'TenantSwitch' })

const tenantStore = useTenantStore()
const userStore = useUserStore()
const router = useRouter()

// 当前租户ID
const currentTenantId = computed(() => tenantStore.currentTenantId)

// 当前租户名称
const currentTenantName = computed(() => {
  return tenantStore.currentTenant?.enterpriseName || '未选择企业'
})

// 租户列表
const tenantList = computed(() => tenantStore.tenantList)

// 是否有管理权限
const hasManagePermission = computed(() => {
  const userInfo = userStore.getUserInfo
  return userInfo?.roles?.includes('R_SUPER') || false
})

// 获取状态标签
const getStatusTag = (status: number) => {
  const map: Record<string, any> = {
    0: 'warning',
    1: 'success',
    2: 'danger',
    3: 'info'
  }
  return map[status] || ''
}

// 获取状态文本
const getStatusLabel = (status: number) => {
  const map: Record<string, string> = {
    0: '待审核',
    1: '已认证',
    2: '审核失败',
    3: '已禁用'
  }
  return map[status] || status
}

// 处理命令
const handleCommand = async (command: string) => {
  if (command === 'manage') {
    router.push('/tenant/list')
    return
  }

  // 切换租户
  if (command !== currentTenantId.value) {
    try {
      const loading = ElMessage.info({
        message: '正在切换租户...',
        duration: 0
      })

      await tenantStore.switchTenant(command)

      loading.close()
      ElMessage.success('切换企业成功')

      // 刷新页面以重新加载权限和菜单
      window.location.reload()
    } catch (error) {
      ElMessage.error('切换租户失败')
    }
  }
}
</script>

<style lang="scss" scoped>
.tenant-switch-trigger {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 12px;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 6px;

  &:hover {
    background-color: var(--el-fill-color-light);
  }
}

.tenant-dropdown-header {
  padding: 8px 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.tenant-item {
  width: 260px;
  padding: 4px 0;

  .tenant-item-main {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .tenant-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--art-gray-900);
  }

  .tenant-info {
    display: flex;
    align-items: center;
  }
}
</style>
