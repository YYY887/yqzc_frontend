import { AppRouteRecord } from '@/types/router'

/** 文件管理路由 */
export const fileRoutes: AppRouteRecord = {
  path: '/file',
  name: 'File',
  component: '/index/index',
  meta: {
    title: 'menus.file.title',
    icon: 'ri:folder-3-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'list',
      name: 'FileList',
      component: '/file/list',
      meta: {
        title: 'menus.file.list',
        icon: 'ri:file-line',
        keepAlive: true
      }
    }
  ]
}
