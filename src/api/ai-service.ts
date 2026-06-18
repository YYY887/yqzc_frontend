import request from '@/utils/http'

export interface AiConfig {
  aiModel: string
  apiKey?: string
  apiEndpoint?: string
  modelParams?: string
  systemPrompt?: string
  maxContextLength?: number
}

export interface AiKnowledgeForm {
  title: string
  content: string
  category?: string
  tags?: string
  priority?: number
}

export interface AiKnowledgeItem extends AiKnowledgeForm {
  id?: number
  knowledgeId?: number
  createTime?: string
  updateTime?: string
  status?: number
}

export interface AiKnowledgeParams {
  category?: string
  keyword?: string
  page?: number
  size?: number
}

export interface AiKnowledgePage {
  total: number
  list: AiKnowledgeItem[]
  pageNum: number
  pageSize: number
  pages: number
}

export const fetchAiConfig = () => {
  return request.get<Partial<AiConfig>>({
    url: '/api/v1/ai/config'
  })
}

export const updateAiConfig = (data: AiConfig) => {
  return request.put<void>({
    url: '/api/v1/ai/config',
    data,
    showSuccessMessage: true
  })
}

export const fetchAiKnowledgeList = (params: AiKnowledgeParams = {}) => {
  return request.get<AiKnowledgePage>({
    url: '/api/v1/ai/knowledge/list',
    params
  })
}

export const createAiKnowledge = (data: AiKnowledgeForm) => {
  return request.post<number>({
    url: '/api/v1/ai/knowledge',
    data,
    showSuccessMessage: true
  })
}

export const updateAiKnowledge = (id: number, data: AiKnowledgeForm) => {
  return request.put<void>({
    url: `/api/v1/ai/knowledge/${id}`,
    data,
    showSuccessMessage: true
  })
}

export const deleteAiKnowledge = (id: number) => {
  return request.del<void>({
    url: `/api/v1/ai/knowledge/${id}`,
    showSuccessMessage: true
  })
}


export interface AiChatRequest {
  sessionId?: string
  message: string
  stream?: boolean
  visitorId?: string
}

export interface AiChatResponse {
  sessionId: string
  conversationId: number
  messageId: number
  content: string
  tokens: number
  knowledgeUsed: number[]
}

export const sendAiChat = (data: AiChatRequest) => {
  return request.post<AiChatResponse>({
    url: '/api/v1/ai/chat',
    data
  })
}

export interface AiConversationItem {
  conversationId: number
  sessionId: string
  userId?: number
  title: string
  startTime?: string
  messageCount?: number
  status?: number
}

export interface AiConversationList {
  total: number
  pages: number
  pageSize: number
  list: AiConversationItem[]
}

export interface AiConversationMessage {
  messageId: number
  conversationId: number
  role: 'user' | 'assistant'
  content: string
  tokens?: number
  model?: string
  latency?: number
  createTime?: string
}

export interface AiConversationMessages {
  total: number
  conversationId: number
  messages: AiConversationMessage[]
  title?: string
}

export const fetchAiConversationList = (
  params: { visitorId?: string; page?: number; size?: number } = {}
) => {
  return request.get<AiConversationList>({
    url: '/api/v1/ai/conversation/list',
    params
  })
}

export const fetchAiConversationMessages = (
  id: number | string,
  params: { page?: number; size?: number } = {}
) => {
  return request.get<AiConversationMessages>({
    url: `/api/v1/ai/conversation/${id}/messages`,
    params
  })
}
