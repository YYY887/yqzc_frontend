import { AppRouteRecord } from '@/types/router'

export const todoRoutes: AppRouteRecord = {
  path: '/todo',
  name: 'Todo',
  component: '/index/index',
  meta: {
    title: 'menus.todo.title',
    icon: 'ri:calendar-todo-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'list',
      name: 'TodoList',
      component: '/todo/list',
      meta: {
        title: 'menus.todo.list',
        icon: 'ri:todo-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    }
  ]
}
