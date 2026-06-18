import AppConfig from '@/config'
import { fetchSystemConfigs, type SystemConfigMap } from '@/api/system-config'
import { resolveFileUrl } from '@/utils/file/url'

const STORAGE_KEY = 'yunqi:system-runtime-config'
const UPDATE_EVENT = 'yunqi-system-config-updated'

interface RuntimeSystemConfig {
  systemName: string
  logo: string
  description: string
  copyright: string
  icp: string
}

const defaultConfig: RuntimeSystemConfig = {
  systemName: AppConfig.systemInfo.name,
  logo: '',
  description: '',
  copyright: '',
  icp: ''
}

const readCache = (): RuntimeSystemConfig => {
  try {
    return {
      ...defaultConfig,
      ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    }
  } catch {
    return { ...defaultConfig }
  }
}

const state = reactive<RuntimeSystemConfig>(readCache())

const normalizeConfigs = (configs: SystemConfigMap | Array<{ configKey: string; configValue: string }>) => {
  if (Array.isArray(configs)) {
    return configs.reduce<SystemConfigMap>((map, item) => {
      map[item.configKey] = item.configValue
      return map
    }, {})
  }

  return configs || {}
}

export const applySystemRuntimeConfig = (
  configs: Partial<RuntimeSystemConfig> | SystemConfigMap | Array<{ configKey: string; configValue: string }>
) => {
  const normalized = normalizeConfigs(configs as SystemConfigMap)

  Object.assign(state, {
    systemName: normalized.systemName || state.systemName || defaultConfig.systemName,
    logo: normalized.logo || '',
    description: normalized.description || '',
    copyright: normalized.copyright || '',
    icp: normalized.icp || ''
  })

  localStorage.setItem(STORAGE_KEY, JSON.stringify(toRaw(state)))
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT))
}

export const loadSystemRuntimeConfig = async () => {
  const configs = await fetchSystemConfigs()
  applySystemRuntimeConfig(configs)
}

export const getCachedSystemName = () => {
  return readCache().systemName || defaultConfig.systemName
}

export const useSystemRuntimeConfig = () => {
  const refreshFromCache = () => {
    Object.assign(state, readCache())
  }

  onMounted(() => {
    window.addEventListener(UPDATE_EVENT, refreshFromCache)
    loadSystemRuntimeConfig().catch(() => refreshFromCache())
  })

  onBeforeUnmount(() => {
    window.removeEventListener(UPDATE_EVENT, refreshFromCache)
  })

  return {
    systemConfig: readonly(state),
    systemName: computed(() => state.systemName || defaultConfig.systemName),
    logoUrl: computed(() => resolveFileUrl(state.logo))
  }
}
