import request from '@/utils/http'

export type SystemConfigMap = Record<string, string>

export interface SystemConfigItem {
  configId: number
  configKey: string
  configValue: string
  configType: string
  description?: string
}

export const fetchSystemConfigs = () => {
  return request.get<SystemConfigMap>({
    url: '/api/v1/system/config'
  })
}

export const fetchSystemConfig = (key: string) => {
  return request.get<SystemConfigItem>({
    url: `/api/v1/system/config/${key}`
  })
}

export const updateSystemConfig = (key: string, configValue: string) => {
  return request.put<void>({
    url: `/api/v1/system/config/${key}`,
    data: { configValue },
    showSuccessMessage: true
  })
}

export const fetchNewUserStatistics = () => {
  return request.get<Record<string, number>>({
    url: '/api/v1/system/statistics/users'
  })
}
