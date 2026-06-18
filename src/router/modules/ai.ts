import { AppRouteRecord } from '@/types/router'

/** AI客服路由 */
export const aiRoutes: AppRouteRecord = {
  path: '/ai',
  name: 'AiService',
  component: '/index/index',
  meta: {
    title: 'menus.ai.title',
    icon: 'ri:chat-3-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'config',
      name: 'AiConfig',
      component: '/ai/config',
      meta: {
        title: 'menus.ai.config',
        icon: 'ri:equalizer-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    },
    {
      path: 'knowledge',
      name: 'AiKnowledge',
      component: '/ai/knowledge',
      meta: {
        title: 'menus.ai.knowledge',
        icon: 'ri:book-2-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    },
    {
      path: 'chat-test',
      name: 'AiChatTest',
      component: '/ai/chat-test',
      meta: {
        title: 'menus.ai.chatTest',
        icon: 'ri:message-3-line',
        keepAlive: false,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    }
  ]
}
