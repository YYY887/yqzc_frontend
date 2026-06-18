<!-- AI配置页面 -->
<template>
  <div class="ai-config-page art-full-height">
    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadConfig">
        <template #left>
          <span class="page-title">AI配置</span>
        </template>
        <template #right>
          <ElButton type="primary" :loading="saving" @click="saveConfig" v-ripple>
            保存配置
          </ElButton>
        </template>
      </ArtTableHeader>

      <ElForm :model="configForm" label-width="120px" class="config-form">
        <ElFormItem label="AI模型" required>
          <ElInput v-model="configForm.aiModel" placeholder="如 openai-gpt4" />
        </ElFormItem>
        <ElFormItem label="API端点">
          <ElInput v-model="configForm.apiEndpoint" placeholder="请输入API端点URL" />
        </ElFormItem>
        <ElFormItem label="API密钥">
          <ElInput
            v-model="configForm.apiKey"
            type="password"
            placeholder="请输入API密钥"
            show-password
          />
        </ElFormItem>
        <ElFormItem label="最大上下文">
          <ElInputNumber v-model="configForm.maxContextLength" :min="0" class="w-full" />
        </ElFormItem>
        <ElFormItem label="模型参数">
          <ElInput
            v-model="configForm.modelParams"
            type="textarea"
            :rows="4"
            placeholder="JSON格式"
          />
        </ElFormItem>
        <ElFormItem label="系统提示词">
          <ElInput
            v-model="configForm.systemPrompt"
            type="textarea"
            :rows="6"
            placeholder="请输入客服机器人系统提示词"
          />
        </ElFormItem>
      </ElForm>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage } from 'element-plus'
  import { fetchAiConfig, updateAiConfig, type AiConfig } from '@/api/ai-service'

  defineOptions({ name: 'AiConfig' })

  const loading = ref(false)
  const saving = ref(false)
  const configForm = reactive<AiConfig>({
    aiModel: '',
    apiKey: '',
    apiEndpoint: '',
    modelParams: '',
    systemPrompt: '',
    maxContextLength: 0
  })

  const loadConfig = async () => {
    loading.value = true
    try {
      Object.assign(configForm, await fetchAiConfig())
    } finally {
      loading.value = false
    }
  }

  const saveConfig = async () => {
    if (!configForm.aiModel) {
      ElMessage.warning('请输入AI模型')
      return
    }

    saving.value = true
    try {
      await updateAiConfig(configForm)
      ElMessage.success('AI配置保存成功')
    } finally {
      saving.value = false
    }
  }

  onMounted(loadConfig)
</script>

<style lang="scss" scoped>
  .ai-config-page {
    min-height: 100%;
  }

  .page-title {
    color: var(--el-text-color-primary);
    font-weight: 600;
  }

  .config-form {
    max-width: 920px;
    padding-top: 8px;
  }
</style>
