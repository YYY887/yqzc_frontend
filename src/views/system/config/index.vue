<!-- 系统配置页面 -->
<template>
  <div class="config-page art-full-height">
    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadConfig">
        <template #left>
          <span class="page-title">系统配置</span>
        </template>
        <template #right>
          <ElButton type="primary" :loading="saving" @click="handleSave" v-ripple>
            保存配置
          </ElButton>
        </template>
      </ArtTableHeader>

      <ElForm :model="form" label-width="120px" class="config-form">
        <ElFormItem label="系统名称">
          <ElInput v-model="form.systemName" placeholder="请输入系统名称" />
        </ElFormItem>
        <ElFormItem label="系统Logo">
          <AttachmentImagePicker v-model="form.logo" />
        </ElFormItem>
        <ElFormItem label="系统描述">
          <ElInput
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请输入系统描述"
          />
        </ElFormItem>
        <ElFormItem label="版权信息">
          <ElInput v-model="form.copyright" placeholder="请输入版权信息" />
        </ElFormItem>
        <ElFormItem label="备案号">
          <ElInput v-model="form.icp" placeholder="请输入备案号" />
        </ElFormItem>
      </ElForm>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage } from 'element-plus'
  import AttachmentImagePicker from '@/components/business/attachment-image-picker/index.vue'
  import { fetchSystemConfigs, updateSystemConfig } from '@/api/system-config'
  import { applySystemRuntimeConfig } from '@/composables/useSystemRuntimeConfig'

  defineOptions({ name: 'SystemConfig' })

  const loading = ref(false)
  const saving = ref(false)

  const form = reactive({
    systemName: '',
    logo: '',
    description: '',
    copyright: '',
    icp: ''
  })

  const configKeys = Object.keys(form) as Array<keyof typeof form>

  const loadConfig = async () => {
    loading.value = true
    try {
      const configs = await fetchSystemConfigs()
      configKeys.forEach((key) => {
        form[key] = configs[key] || ''
      })
      applySystemRuntimeConfig(form)
    } finally {
      loading.value = false
    }
  }

  const handleSave = async () => {
    saving.value = true
    try {
      await Promise.all(configKeys.map((key) => updateSystemConfig(key, form[key])))
      applySystemRuntimeConfig(form)
      ElMessage.success('配置保存成功')
      await loadConfig()
    } finally {
      saving.value = false
    }
  }

  onMounted(loadConfig)
</script>

<style lang="scss" scoped>
  .config-page {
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
