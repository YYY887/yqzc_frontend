<!-- AI对话测试页面 -->
<template>
  <div class="ai-chat-page art-full-height">
    <ElCard class="art-table-card">
      <ArtTableHeader :loading="historyLoading || listLoading" @refresh="loadConversations">
        <template #left>
          <span class="page-title">AI对话测试</span>
        </template>
      </ArtTableHeader>

      <div class="chat-layout">
        <aside class="conversation-list art-card-xs" v-loading="listLoading">
          <div
            v-for="item in conversations"
            :key="item.conversationId"
            class="conversation-item"
            :class="{ active: item.conversationId === activeConversationId }"
            @click="loadHistory(item.conversationId)"
          >
            <div class="conversation-title">{{ item.title || '未命名对话' }}</div>
            <div class="conversation-meta">
              {{ item.messageCount || 0 }} 条 · {{ formatTime(item.startTime) }}
            </div>
          </div>
          <ElEmpty v-if="!conversations.length && !listLoading" description="暂无历史" />
        </aside>

        <section class="chat-panel">
          <div ref="messageContainer" class="message-list" v-loading="historyLoading">
            <ElEmpty v-if="!messages.length && !historyLoading" description="暂无对话" />
            <div
              v-for="item in messages"
              :key="item.id"
              class="message-row"
              :class="{ 'is-user': item.role === 'user' }"
            >
              <ElAvatar :size="32">
                <ArtSvgIcon :icon="item.role === 'user' ? 'ri:user-line' : 'ri:robot-2-line'" />
              </ElAvatar>
              <div class="message-content art-card-xs">{{ item.content }}</div>
            </div>
            <div v-if="sending" class="message-row">
              <ElAvatar :size="32">
                <ArtSvgIcon icon="ri:robot-2-line" />
              </ElAvatar>
              <div class="message-content art-card-xs">
                <ElIcon class="is-loading"><Loading /></ElIcon>
                <span class="ml-2">正在回复...</span>
              </div>
            </div>
          </div>

          <div class="composer">
            <ElInput
              v-model="message"
              type="textarea"
              :rows="3"
              resize="none"
              placeholder="输入测试问题"
              @keydown.ctrl.enter="send"
            />
            <ElButton type="primary" :loading="sending" @click="send" v-ripple>发送</ElButton>
          </div>
        </section>
      </div>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { Loading } from '@element-plus/icons-vue'
  import { ElMessage } from 'element-plus'
  import {
    fetchAiConversationList,
    fetchAiConversationMessages,
    sendAiChat,
    type AiConversationItem
  } from '@/api/ai-service'

  defineOptions({ name: 'AiChatTest' })

  const sending = ref(false)
  const listLoading = ref(false)
  const historyLoading = ref(false)
  const message = ref('')
  const sessionId = ref('')
  const activeConversationId = ref<number>()
  const messageContainer = ref<HTMLElement>()
  const conversations = ref<AiConversationItem[]>([])
  const messages = ref<{ id: number; role: 'user' | 'assistant'; content: string }[]>([])

  const scrollToBottom = () => {
    nextTick(() => {
      if (!messageContainer.value) return
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
    })
  }

  const formatTime = (time?: string) => {
    if (!time) return '-'
    return time.replace('T', ' ').slice(0, 16)
  }

  const loadConversations = async () => {
    listLoading.value = true
    try {
      const data = await fetchAiConversationList({ page: 1, size: 20 })
      conversations.value = data.list || []
    } finally {
      listLoading.value = false
    }
  }

  const loadHistory = async (conversationId: number) => {
    activeConversationId.value = conversationId
    historyLoading.value = true
    try {
      const data = await fetchAiConversationMessages(conversationId, { page: 1, size: 50 })
      messages.value = (data.messages || []).map((item) => ({
        id: item.messageId,
        role: item.role,
        content: item.content
      }))
      scrollToBottom()
    } finally {
      historyLoading.value = false
    }
  }

  const send = async () => {
    const content = message.value.trim()
    if (!content) {
      ElMessage.warning('请输入测试问题')
      return
    }

    messages.value.push({
      id: Date.now(),
      role: 'user',
      content
    })
    message.value = ''
    scrollToBottom()

    sending.value = true
    try {
      const res = await sendAiChat({
        sessionId: sessionId.value,
        message: content,
        stream: false
      })

      sessionId.value = res.sessionId
      activeConversationId.value = res.conversationId
      messages.value.push({
        id: res.messageId || Date.now() + 1,
        role: 'assistant',
        content: res.content || ''
      })
      await loadConversations()
      scrollToBottom()
    } finally {
      sending.value = false
    }
  }

  onMounted(loadConversations)
</script>

<style lang="scss" scoped>
  .ai-chat-page {
    min-height: 100%;
  }

  .page-title {
    color: var(--el-text-color-primary);
    font-weight: 600;
  }

  .chat-layout {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 16px;
  }

  .conversation-list {
    height: calc(100vh - 230px);
    min-height: 420px;
    padding: 8px;
    overflow-y: auto;
  }

  .conversation-item {
    padding: 10px;
    border-radius: 6px;
    cursor: pointer;

    &:hover,
    &.active {
      background: var(--el-color-primary-light-9);
    }
  }

  .conversation-title {
    overflow: hidden;
    color: var(--el-text-color-primary);
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .conversation-meta {
    margin-top: 4px;
    color: var(--el-text-color-secondary);
    font-size: 12px;
  }

  .message-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: calc(100vh - 330px);
    min-height: 320px;
    padding: 8px 2px 18px;
    overflow-y: auto;
  }

  .message-row {
    display: flex;
    align-items: flex-start;
    gap: 10px;

    &.is-user {
      flex-direction: row-reverse;

      .message-content {
        background: var(--el-color-primary-light-9);
        color: var(--el-color-primary);
      }
    }
  }

  .message-content {
    max-width: min(720px, 76%);
    padding: 10px 12px;
    color: var(--el-text-color-primary);
    line-height: 1.7;
    white-space: pre-wrap;
  }

  .composer {
    display: grid;
    grid-template-columns: 1fr 92px;
    gap: 12px;
    align-items: end;
    padding-top: 16px;
    border-top: 1px solid var(--el-border-color-lighter);
  }

  @media (max-width: 980px) {
    .chat-layout {
      grid-template-columns: 1fr;
    }

    .conversation-list {
      height: auto;
      min-height: 160px;
      max-height: 240px;
    }
  }
</style>
