import { AppRouteRecord } from '@/types/router'

/**
 * 文章管理路由
 */
export const articleRoutes: AppRouteRecord = {
  path: '/article',
  name: 'Article',
  component: '/index/index',
  meta: {
    title: 'menus.article.title',
    icon: 'ri:article-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'list',
      name: 'ArticleList',
      component: '/article/list',
      meta: {
        title: 'menus.article.list',
        icon: 'ri:file-list-3-line',
        keepAlive: true
      }
    },

    {
      path: 'category',
      name: 'ArticleCategory',
      component: '/article/category',
      meta: {
        title: 'menus.article.category',
        icon: 'ri:folder-line',
        keepAlive: true
      }
    },
    {
      path: 'publish',
      name: 'ArticlePublish',
      component: '/article/publish',
      meta: {
        title: 'menus.article.publish',
        icon: 'ri:edit-box-line',
        keepAlive: false
      }
    },
    {
      path: 'edit/:id',
      name: 'ArticleEdit',
      component: '/article/publish',
      meta: {
        title: 'menus.article.edit',
        icon: 'ri:edit-line',
        isHide: true,
        keepAlive: false
      }
    },
    {
      path: 'detail/:id',
      name: 'ArticleDetail',
      component: '/article/detail',
      meta: {
        title: 'menus.article.detail',
        icon: 'ri:article-line',
        isHide: true,
        keepAlive: false
      }
    }
  ]
}
