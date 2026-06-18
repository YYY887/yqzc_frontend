import { AppRouteRecord } from '@/types/router'

/** 企业管理路由 */
export const tenantRoutes: AppRouteRecord = {
  path: '/tenant',
  name: 'Tenant',
  component: '/index/index',
  meta: {
    title: 'menus.tenant.title',
    icon: 'ri:building-line',
    roles: ['R_SUPER']
  },
  children: [
    {
      path: 'list',
      name: 'TenantList',
      component: '/tenant/list',
      meta: {
        title: 'menus.tenant.list',
        icon: 'ri:building-4-line',
        keepAlive: true,
        roles: ['R_SUPER']
      }
    },
    {
      path: 'detail/:id',
      name: 'TenantDetail',
      component: '/tenant/detail',
      meta: {
        title: 'menus.tenant.detail',
        icon: 'ri:file-text-line',
        isHide: true,
        keepAlive: false
      }
    }
  ]
}
