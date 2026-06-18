<!-- 文章列表页面 -->
<template>
  <div class="article-list-page art-full-height">
    <ElCard class="art-table-card" v-loading="loading">
      <div class="article-toolbar">
        <ElInput
          v-model="searchForm.keyword"
          class="keyword-input"
          clearable
          placeholder="输入文章标题查询"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <ArtSvgIcon icon="ri:search-line" />
          </template>
        </ElInput>

        <ElSelect
          v-model="searchForm.categoryId"
          class="filter-select"
          clearable
          placeholder="全部分类"
          @change="handleSearch"
        >
          <ElOption
            v-for="category in flatCategories"
            :key="category.categoryId"
            :label="category.categoryName"
            :value="category.categoryId"
          />
        </ElSelect>

        <ElSelect
          v-model="searchForm.status"
          class="filter-select"
          clearable
          placeholder="全部状态"
          @change="handleSearch"
        >
          <ElOption label="草稿" :value="0" />
          <ElOption label="已发布" :value="1" />
        </ElSelect>

        <ElSegmented v-model="activeYear" :options="yearOptions" @change="handleYearChange" />

        <div class="toolbar-spacer" />
        <ElButton type="primary" @click="handlePublish" v-ripple>新增文章</ElButton>
      </div>

      <div v-if="filteredArticles.length" class="article-grid">
        <article v-for="article in filteredArticles" :key="article.articleId" class="article-card">
          <div class="cover-wrap">
            <ElImage
              v-if="article.cover"
              :src="article.cover"
              fit="cover"
              class="cover-image"
              lazy
            />
            <div v-else class="cover-empty">无封面</div>
            <ElTag v-if="article.categoryName" class="cover-tag" effect="dark" round>
              {{ article.categoryName }}
            </ElTag>
          </div>

          <div class="article-body">
            <h3 class="article-title" :title="article.title">{{ article.title }}</h3>
            <p v-if="article.summary" class="article-summary">{{ article.summary }}</p>

            <div class="article-meta">
              <span>
                <ArtSvgIcon icon="ri:time-line" />
                {{ formatDate(article.publishTime || article.createTime) }}
              </span>
              <span>
                <ArtSvgIcon icon="ri:eye-line" />
                {{ article.viewCount || 0 }}
              </span>
              <span>
                <ArtSvgIcon icon="ri:message-3-line" />
                {{ article.commentCount || 0 }}
              </span>
            </div>

            <div class="article-footer">
              <ElTag :type="article.status === 1 ? 'success' : 'info'" size="small">
                {{ article.status === 1 ? '已发布' : '草稿' }}
              </ElTag>
              <div class="article-actions">
                <ElButton link type="primary" @click="handleView(article)">查看</ElButton>
                <ElButton link type="primary" @click="handleEdit(article)">编辑</ElButton>
                <ElButton link type="danger" @click="handleDelete(article)">删除</ElButton>
              </div>
            </div>
          </div>
        </article>
      </div>

      <ElEmpty v-else description="暂无文章" />

      <div class="pagination">
        <ElPagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { useRoute, useRouter } from 'vue-router'
  import {
    deleteArticle,
    fetchArticleList,
    fetchCategoryTree,
    type ArticleInfo,
    type CategoryInfo
  } from '@/api/content'
  import { resolveFileUrl } from '@/utils/file/url'

  defineOptions({ name: 'ArticleList' })

  const route = useRoute()
  const router = useRouter()
  const loading = ref(false)
  const tableData = ref<ArticleInfo[]>([])
  const categories = ref<CategoryInfo[]>([])
  const activeYear = ref('All')

  const searchForm = reactive({
    keyword: '',
    categoryId: undefined as number | undefined,
    status: undefined as number | undefined
  })

  const pagination = reactive({
    page: 1,
    pageSize: 10,
    total: 0
  })

  const flatCategories = computed(() => flattenCategories(categories.value))

  const years = computed(() => {
    const result = new Set<string>()

    tableData.value.forEach((article) => {
      const year = String(article.publishTime || article.createTime || '').slice(0, 4)
      if (/^\d{4}$/.test(year)) result.add(year)
    })

    return [...result].sort((a, b) => Number(b) - Number(a))
  })

  const yearOptions = computed(() => ['All', ...years.value])

  const filteredArticles = computed(() => {
    if (activeYear.value === 'All') return tableData.value

    return tableData.value.filter((article) => {
      const time = article.publishTime || article.createTime || ''
      return String(time).startsWith(activeYear.value)
    })
  })

  function flattenCategories(list: CategoryInfo[]): CategoryInfo[] {
    return list.flatMap((item) => [item, ...flattenCategories(item.children || [])])
  }

  const formatDate = (date?: string) => {
    if (!date) return '-'
    return date.slice(0, 10)
  }

  const loadData = async () => {
    loading.value = true
    try {
      const data = await fetchArticleList({
        keyword: searchForm.keyword || undefined,
        categoryId: searchForm.categoryId,
        status: searchForm.status,
        page: pagination.page,
        size: pagination.pageSize
      })

      tableData.value = (data.list || []).map((article) => ({
        ...article,
        cover: resolveFileUrl(article.cover)
      }))
      pagination.total = data.total || 0
    } catch (error) {
      ElMessage.error('加载文章失败')
    } finally {
      loading.value = false
    }
  }

  const handleSearch = () => {
    pagination.page = 1
    loadData()
  }

  const handleYearChange = () => {
    pagination.page = 1
  }

  const handlePublish = () => {
    router.push('/article/publish')
  }

  const handleEdit = (row: ArticleInfo) => {
    router.push(`/article/edit/${row.articleId}`)
  }

  const handleView = (row: ArticleInfo) => {
    router.push(`/article/detail/${row.articleId}`)
  }

  const handleDelete = async (row: ArticleInfo) => {
    await ElMessageBox.confirm(`确定要删除文章“${row.title}”吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await deleteArticle(row.articleId)
    await loadData()
  }

  const handleSizeChange = () => {
    loadData()
  }

  const handlePageChange = () => {
    loadData()
  }

  const loadCategories = async () => {
    categories.value = await fetchCategoryTree()
  }

  onMounted(async () => {
    await loadCategories()
    await loadData()
  })

  onActivated(async () => {
    await loadCategories()
    await loadData()
  })

  watch(
    () => route.query.refresh,
    async () => {
      await loadCategories()
      await loadData()
    }
  )
</script>

<style lang="scss" scoped>
  .article-list-page {
    min-height: 100%;
  }

  .article-toolbar {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
  }

  .keyword-input {
    width: 300px;
  }

  .filter-select {
    width: 150px;
  }

  .toolbar-spacer {
    flex: 1;
  }

  .article-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 18px;
  }

  .article-card {
    overflow: hidden;
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;
    background: var(--el-bg-color);
    transition:
      border-color 0.16s ease,
      box-shadow 0.16s ease,
      transform 0.16s ease;

    &:hover {
      border-color: var(--el-border-color);
      box-shadow: var(--el-box-shadow-light);
      transform: translateY(-1px);
    }
  }

  .cover-wrap {
    position: relative;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: var(--art-gray-200);
  }

  .cover-image,
  .cover-empty {
    width: 100%;
    height: 100%;
  }

  .cover-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--el-text-color-secondary);
    font-size: 13px;
  }

  .cover-tag {
    position: absolute;
    right: 8px;
    top: 8px;
    border: 0;
    background: rgb(31 41 55 / 72%);
  }

  .article-body {
    padding: 14px;
  }

  .article-title {
    display: -webkit-box;
    min-height: 44px;
    margin: 0;
    overflow: hidden;
    color: var(--el-text-color-primary);
    font-size: 16px;
    font-weight: 600;
    line-height: 1.4;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .article-summary {
    display: -webkit-box;
    min-height: 40px;
    margin: 8px 0 0;
    overflow: hidden;
    color: var(--el-text-color-secondary);
    font-size: 13px;
    line-height: 1.55;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .article-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 12px;
    color: var(--el-text-color-secondary);
    font-size: 12px;

    span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  }

  .article-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 12px;
  }

  .article-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 18px;
  }

  @media (max-width: 980px) {
    .article-toolbar {
      align-items: stretch;
      flex-direction: column;
    }

    .keyword-input,
    .filter-select {
      width: 100%;
    }

    .toolbar-spacer {
      display: none;
    }
  }
</style>
