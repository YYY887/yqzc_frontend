import { AppRouteRecord } from '@/types/router'

export const profileRoutes: AppRouteRecord = {
  path: '/profile-center',
  name: 'ProfileCenterLayout',
  component: '/index/index',
  meta: {
    title: 'topBar.user.userCenter',
    icon: 'ri:user-3-line',
    isHide: true
  },
  children: [
    {
      path: '/system/user-center',
      name: 'UserCenter',
      component: '/system/user-center',
      meta: {
        title: 'topBar.user.userCenter',
        icon: 'ri:user-3-line',
        isHide: true
      }
    }
  ]
}
