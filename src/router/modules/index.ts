import { AppRouteRecord } from '@/types/router'
import { dashboardRoutes } from './dashboard'
import { managementRoutes } from './management'
import { systemRoutes } from './system'
import { articleRoutes } from './article'
import { fileRoutes } from './file'
import { aiRoutes } from './ai'
import { todoRoutes } from './todo'
import { profileRoutes } from './profile'

/**
 * 导出所有模块化路由
 */
export const routeModules: AppRouteRecord[] = [
  dashboardRoutes,
  managementRoutes,
  systemRoutes,
  articleRoutes,
  fileRoutes,
  todoRoutes,
  profileRoutes,
  aiRoutes
]
