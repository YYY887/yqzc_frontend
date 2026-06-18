import { AppRouteRecord } from '@/types/router'

/** 管理模块路由 */
export const managementRoutes: AppRouteRecord = {
  path: '/management',
  name: 'Management',
  component: '/index/index',
  meta: {
    title: 'menus.management.title',
    icon: 'ri:group-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'user',
      name: 'ManagementUser',
      component: '/system/user',
      meta: {
        title: 'menus.management.user',
        icon: 'ri:user-settings-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    },
    {
      path: 'permission',
      name: 'ManagementPermission',
      component: '/system/role',
      meta: {
        title: 'menus.management.permission',
        icon: 'ri:shield-check-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN'],
        authList: [
          { title: '新增', authMark: 'add' },
          { title: '编辑', authMark: 'edit' },
          { title: '删除', authMark: 'delete' }
        ]
      }
    },
    {
      path: 'tenant',
      name: 'ManagementTenant',
      component: '/tenant/list',
      meta: {
        title: 'menus.management.tenant',
        icon: 'ri:building-4-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    },
    {
      path: 'tenant/detail/:id',
      name: 'ManagementTenantDetail',
      component: '/tenant/detail',
      meta: {
        title: 'menus.tenant.detail',
        icon: 'ri:file-text-line',
        isHide: true,
        keepAlive: false,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    }
  ]
}
