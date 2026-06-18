<template>
  <div class="image-picker">
    <div v-if="modelValue" class="preview"><img :src="resolveFileUrl(modelValue)" alt="图片预览" /></div>
    <div v-else class="placeholder">暂无图片</div>
    <div class="actions">
      <ElUpload :show-file-list="false" :auto-upload="false" accept="image/png,image/jpeg,image/webp,image/gif" @change="handleUpload">
        <ElButton>上传图片</ElButton>
      </ElUpload>
      <ElButton @click="openLibrary">附件库选择</ElButton>
    </div>

    <ElDialog v-model="visible" title="从附件库选择" width="820px" align-center>
      <div class="library" v-loading="loading">
        <div v-for="file in images" :key="file.fileId" class="library-item" @click="selectFile(file)">
          <img :src="resolveFileUrl(file.fileUrl)" :alt="file.originalName || file.fileName" />
          <span>{{ file.originalName || file.fileName }}</span>
        </div>
      </div>
      <ElEmpty v-if="!loading && images.length === 0" description="暂无图片文件" />
      <template #footer><ElButton @click="visible = false">关闭</ElButton></template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { UploadFile } from 'element-plus'
import { fetchFileList, uploadFile, type UploadedFile } from '@/api/file'
import { resolveFileUrl } from '@/utils/file/url'

const props = defineProps<{ modelValue?: string }>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
  uploaded: [file: UploadedFile]
  selected: [file: UploadedFile]
}>()
const visible = ref(false)
const loading = ref(false)
const images = ref<UploadedFile[]>([])

const handleUpload = async (file: UploadFile) => {
  if (!file.raw) return
  const uploaded = await uploadFile(file.raw)
  emit('update:modelValue', uploaded.fileUrl)
  emit('uploaded', uploaded)
  if (visible.value) await loadImages()
  ElMessage.success('图片上传成功')
}

const loadImages = async () => {
  loading.value = true
  try {
    const data = await fetchFileList({ fileType: 'image', page: 1, size: 60 })
    images.value = data.list || []
  } finally {
    loading.value = false
  }
}

const openLibrary = async () => {
  visible.value = true
  await loadImages()
}

const selectFile = (file: UploadedFile) => {
  emit('update:modelValue', file.fileUrl)
  emit('selected', file)
  visible.value = false
}
</script>

<style lang="scss" scoped>
.image-picker { display: flex; align-items: center; gap: 14px; }
.preview, .placeholder { width: 112px; height: 80px; overflow: hidden; border: 1px solid var(--el-border-color); border-radius: 8px; background: rgb(17 24 39 / 5%); }
.preview img { width: 100%; height: 100%; object-fit: contain; display: block; }.placeholder { display: flex; align-items: center; justify-content: center; color: var(--el-text-color-secondary); font-size: 13px; }
.actions { display: flex; gap: 10px; }
.library { display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 12px; max-height: 56vh; overflow: auto; }
.library-item { min-width: 0; padding: 8px; border: 1px solid var(--el-border-color); border-radius: 8px; cursor: pointer; }
.library-item:hover { border-color: var(--el-color-primary); }.library-item img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 6px; background: rgb(17 24 39 / 5%); }.library-item span { display: block; margin-top: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; color: var(--el-text-color-secondary); }
:global(html.dark) { .preview, .placeholder, .library-item img { background: rgb(255 255 255 / 7%); } }
</style>
