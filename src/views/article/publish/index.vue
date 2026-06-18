<!-- 文章发布/编辑页面 - 微信公众号风格 -->
<template>
  <div class="article-publish-page">
    <div class="article-container">
      <!-- 主编辑区 -->
      <div class="main-editor">
        <!-- 标题输入 -->
        <ElInput
          v-model="formData.title"
          placeholder="请输入文章标题（最多100字符）"
          maxlength="100"
          show-word-limit
          class="title-input"
        />

        <!-- 分类选择 -->
        <ElSelect
          v-model="formData.categoryId"
          placeholder="请选择文章类型"
          class="category-select"
        >
          <ElOption
            v-for="category in categories"
            :key="category.categoryId"
            :label="category.categoryName"
            :value="category.categoryId"
          />
        </ElSelect>

        <!-- 富文本编辑器 -->
        <div class="editor-container">
          <div class="editor-actions">
            <ElButton @click="openImageLibrary" v-ripple>从附件库插入图片</ElButton>
          </div>
          <ArtWangEditor
            ref="editorRef"
            v-model="formData.content"
            height="600px"
            placeholder="请输入内容"
            :upload-config="editorUploadConfig"
          />
        </div>
      </div>

      <!-- 右侧设置面板 -->
      <div class="settings-panel">
        <div class="panel-title">发布设置</div>

        <!-- 封面设置 -->
        <div class="setting-item">
          <div class="item-label">封面</div>
          <AttachmentImagePicker v-model="formData.cover" />
          <div class="item-hint">建议尺寸 16:9，jpg/png 格式</div>
        </div>

        <!-- 摘要 -->
        <div class="setting-item">
          <div class="item-label label-row">
            <span>摘要</span>
            <ElButton link type="primary" :loading="summaryLoading" @click="handleAiSummary">
              AI生成摘要
            </ElButton>
          </div>
          <ElInput
            v-model="formData.summary"
            type="textarea"
            :rows="4"
            placeholder="请输入文章摘要"
            maxlength="200"
            show-word-limit
          />
        </div>

        <!-- 可见性 -->
        <div class="setting-item">
          <div class="item-label">可见</div>
          <ElSwitch v-model="formData.visible" active-text="是" inactive-text="否" />
        </div>

        <!-- 发布按钮 -->
        <div class="publish-actions">
          <ElButton class="action-button" @click="handleSaveDraft" :loading="loading">
            保存草稿
          </ElButton>
          <ElButton type="primary" class="action-button" @click="handlePublish" :loading="loading">
            发布
          </ElButton>
        </div>
      </div>
    </div>

    <ElDialog v-model="imageLibraryVisible" title="从附件库选择图片" width="860px" align-center>
      <div class="image-library" v-loading="imageLibraryLoading">
        <button
          v-for="file in imageLibrary"
          :key="file.fileId"
          class="image-library-item"
          type="button"
          @click="insertLibraryImage(file)"
        >
          <img :src="resolveFileUrl(file.fileUrl)" :alt="file.originalName || file.fileName" />
          <span>{{ file.originalName || file.fileName }}</span>
        </button>
      </div>
      <ElEmpty v-if="!imageLibraryLoading && !imageLibrary.length" description="暂无图片文件" />
      <template #footer>
        <ElButton @click="imageLibraryVisible = false">关闭</ElButton>
      </template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  createArticle,
  aiSummaryArticle,
  fetchArticleDetail,
  fetchCategoryTree,
  updateArticle,
  type CategoryInfo
} from '@/api/content'
import { fetchFileList, type UploadedFile } from '@/api/file'
import AttachmentImagePicker from '@/components/business/attachment-image-picker/index.vue'
import ArtWangEditor from '@/components/core/forms/art-wang-editor/index.vue'
import { resolveFileUrl } from '@/utils/file/url'

defineOptions({ name: 'ArticlePublish' })

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const summaryLoading = ref(false)
const isEdit = ref(false)
const categories = ref<CategoryInfo[]>([])
const editorRef = ref<{ insertImage: (url: string, alt?: string) => void }>()
const imageLibraryVisible = ref(false)
const imageLibraryLoading = ref(false)
const imageLibrary = ref<UploadedFile[]>([])

const editorUploadConfig = {
  server: '/api/v1/file/upload',
  isCustomUpload: true,
  maxFileSize: 10 * 1024 * 1024,
  maxNumberOfFiles: 20
}

// 表单数据
const formData = reactive({
  title: '',
  categoryId: undefined as number | undefined,
  cover: '',
  summary: '',
  content: '',
  visible: true
})

const buildArticlePayload = (status: number) => {
  return {
    title: formData.title,
    summary: formData.summary,
    content: formData.content,
    cover: formData.cover,
    categoryId: formData.categoryId,
    status
  }
}

const getAiText = (data: Record<string, unknown>) => {
  const keys = ['summary', 'content', 'text', 'result', 'data']
  for (const key of keys) {
    const value = data?.[key]
    if (typeof value === 'string') return value
  }
  return Object.values(data || {}).find((value) => typeof value === 'string') as string | undefined
}

const handleAiSummary = async () => {
  if (!formData.content) {
    ElMessage.warning('请输入正文后再生成摘要')
    return
  }

  summaryLoading.value = true
  try {
    const data = await aiSummaryArticle({
      title: formData.title,
      content: formData.content
    })
    formData.summary = getAiText(data) || formData.summary
  } finally {
    summaryLoading.value = false
  }
}

const loadImageLibrary = async () => {
  imageLibraryLoading.value = true
  try {
    const data = await fetchFileList({ fileType: 'image', page: 1, size: 80 })
    imageLibrary.value = data.list || []
  } finally {
    imageLibraryLoading.value = false
  }
}

const openImageLibrary = async () => {
  imageLibraryVisible.value = true
  await loadImageLibrary()
}

const insertLibraryImage = (file: UploadedFile) => {
  editorRef.value?.insertImage(resolveFileUrl(file.fileUrl), file.originalName || file.fileName)
  imageLibraryVisible.value = false
}

// 保存草稿
const handleSaveDraft = async () => {
  if (!formData.title) {
    ElMessage.warning('请输入文章标题')
    return
  }

  loading.value = true
  try {
    const payload = buildArticlePayload(0)

    if (isEdit.value) {
      await updateArticle(route.params.id as string, payload)
    } else {
      const articleId = await createArticle(payload)
      isEdit.value = true
      await router.replace(`/article/edit/${articleId}`)
    }

    ElMessage.success('草稿已保存')
    await loadArticle()
  } catch (error) {
    ElMessage.error('保存失败')
  } finally {
    loading.value = false
  }
}

// 发布文章
const handlePublish = async () => {
  if (!formData.title) {
    ElMessage.warning('请输入文章标题')
    return
  }
  if (!formData.categoryId) {
    ElMessage.warning('请选择文章分类')
    return
  }
  if (!formData.content) {
    ElMessage.warning('请输入文章内容')
    return
  }

  loading.value = true
  try {
    const payload = buildArticlePayload(1)

    if (isEdit.value) {
      await updateArticle(route.params.id as string, payload)
    } else {
      await createArticle(payload)
    }

    ElMessage.success('发布成功')
    await router.push({
      path: '/article/list',
      query: { refresh: String(Date.now()) }
    })
  } catch (error) {
    ElMessage.error('发布失败')
  } finally {
    loading.value = false
  }
}

// 加载文章数据（编辑模式）
const loadArticle = async () => {
  const articleId = route.params.id as string
  if (articleId) {
    isEdit.value = true
    const article = await fetchArticleDetail(articleId)
    Object.assign(formData, {
      title: article.title || '',
      categoryId: article.categoryId,
      cover: article.cover || '',
      summary: article.summary || '',
      content: article.content || '',
      visible: article.status === 1
    })
  } else {
    isEdit.value = false
  }
}

onMounted(async () => {
  categories.value = await fetchCategoryTree()
  await loadArticle()
})
</script>

<style lang="scss" scoped>
.article-publish-page {
  height: 100%;
  background: var(--el-bg-color-page);
  padding: 20px;
  overflow-y: auto;
}

.article-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  gap: 20px;
}

.main-editor {
  flex: 1;
  background: var(--el-bg-color);
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);

  .title-input {
    :deep(.el-input__wrapper) {
      border: none;
      box-shadow: none;
      padding: 0;

      .el-input__inner {
        font-size: 24px;
        font-weight: 600;
        height: 60px;
      }
    }
  }

  .category-select {
    margin-top: 20px;
    width: 300px;
  }

  .editor-container {
    margin-top: 20px;
  }

  .editor-actions {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 10px;
  }
}

.image-library {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
  gap: 12px;
  max-height: 58vh;
  overflow: auto;
}

.image-library-item {
  min-width: 0;
  padding: 8px;
  text-align: left;
  cursor: pointer;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;

  &:hover {
    border-color: var(--el-border-color);
    background: var(--el-fill-color-light);
  }

  img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 6px;
    background: rgb(17 24 39 / 5%);
  }

  span {
    display: block;
    margin-top: 7px;
    overflow: hidden;
    color: var(--el-text-color-secondary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.settings-panel {
  width: 350px;
  background: var(--el-bg-color);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  align-self: flex-start;
  position: sticky;
  top: 20px;

  .panel-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .setting-item {
    margin-bottom: 24px;

    .item-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      color: var(--el-text-color-regular);
      margin-bottom: 12px;
    }

    .item-hint {
      font-size: 12px;
      color: var(--el-text-color-secondary);
      margin-top: 8px;
    }
  }

  .publish-actions {
    display: grid;
    gap: 12px;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid var(--el-border-color-lighter);

    .action-button {
      width: 100%;
      margin-left: 0;
    }
  }
}

.cover-uploader {
  :deep(.el-upload) {
    width: 100%;
    border: 2px dashed var(--el-border-color);
    border-radius: 8px;
    cursor: pointer;
    overflow: hidden;
    transition: all 0.3s;

    &:hover {
      border-color: var(--el-color-primary);
    }
  }

  .cover-preview-wrapper {
    position: relative;
    width: 100%;
    height: 180px;

    .cover-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .cover-mask {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s;
      color: white;

      &:hover {
        opacity: 1;
      }
    }
  }

  .cover-upload-placeholder {
    height: 180px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: var(--el-text-color-secondary);

    .upload-icon {
      font-size: 48px;
      font-weight: 300;
      margin-bottom: 8px;
    }

    .upload-text {
      font-size: 14px;
    }
  }
}
</style>
