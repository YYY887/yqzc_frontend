/**
 * 企业状态管理模块
 *
 * 前端目录暂沿用 tenant 命名，状态内容已按后端“企业管理”接口对齐。
 */
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { TenantInfo, TenantListItem } from '@/types/tenant'
import { StorageConfig } from '@/utils/storage/storage-config'

export const useTenantStore = defineStore(
  'tenantStore',
  () => {
    const currentTenantId = ref('')
    const currentTenant = ref<TenantInfo | null>(null)
    const tenantList = ref<TenantListItem[]>([])

    const getCurrentTenant = computed(() => currentTenant.value)
    const getTenantList = computed(() => tenantList.value)
    const hasTenant = computed(() => Boolean(currentTenantId.value))

    const setCurrentTenant = (tenant: TenantInfo) => {
      currentTenant.value = tenant
      currentTenantId.value = String(tenant.enterpriseId)
    }

    const setTenantList = (list: TenantListItem[]) => {
      tenantList.value = list
    }

    const switchTenant = async (tenantId: string) => {
      const tenant = tenantList.value.find((item) => String(item.enterpriseId) === tenantId)

      if (!tenant) return false

      currentTenantId.value = tenantId
      currentTenant.value = tenant
      return true
    }

    const clearTenant = () => {
      currentTenantId.value = ''
      currentTenant.value = null
      tenantList.value = []
    }

    return {
      currentTenantId,
      currentTenant,
      tenantList,
      getCurrentTenant,
      getTenantList,
      hasTenant,
      setCurrentTenant,
      setTenantList,
      switchTenant,
      clearTenant
    }
  },
  {
    persist: {
      key: StorageConfig.TENANT.key,
      storage: localStorage,
      pick: ['currentTenantId', 'currentTenant', 'tenantList']
    }
  }
)
