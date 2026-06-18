<!-- 文章详情页面 -->
<template>
  <div class="article-detail-page">
    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadArticle">
        <template #left>
          <ElButton @click="router.back()" v-ripple>返回</ElButton>
        </template>
        <template #right>
          <ElButton type="primary" @click="router.push(`/article/edit/${article?.articleId}`)" v-ripple>
            编辑文章
          </ElButton>
        </template>
      </ArtTableHeader>

      <article v-if="article" class="article-content">
        <ElImage
          v-if="article.cover"
          :src="resolveFileUrl(article.cover)"
          fit="cover"
          class="cover"
          preview-teleported
          :preview-src-list="[resolveFileUrl(article.cover)]"
        />
        <h1>{{ article.title }}</h1>
        <div class="meta">
          <span>{{ article.categoryName || '未分类' }}</span>
          <span>{{ article.authorName || '-' }}</span>
          <span>{{ article.publishTime || article.createTime || '-' }}</span>
          <span>阅读 {{ article.viewCount || 0 }}</span>
        </div>
        <p v-if="article.summary" class="summary">{{ article.summary }}</p>
        <div class="rich-content" v-html="article.content"></div>
      </article>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { useRoute, useRouter } from 'vue-router'
  import { fetchArticleDetail, type ArticleInfo } from '@/api/content'
  import { resolveFileUrl } from '@/utils/file/url'

  defineOptions({ name: 'ArticleDetail' })

  const route = useRoute()
  const router = useRouter()
  const loading = ref(false)
  const article = ref<ArticleInfo>()

  const loadArticle = async () => {
    loading.value = true
    try {
      article.value = await fetchArticleDetail(route.params.id as string)
    } finally {
      loading.value = false
    }
  }

  onMounted(loadArticle)
</script>

<style lang="scss" scoped>
  .article-detail-page {
    height: 100%;
    overflow-y: auto;
  }

  .article-content {
    max-width: 920px;
    margin: 0 auto;
    padding-bottom: 48px;
  }

  .cover {
    width: 100%;
    max-height: 420px;
    margin-bottom: 24px;
    overflow: hidden;
    border-radius: 8px;
  }

  h1 {
    margin: 0;
    color: var(--el-text-color-primary);
    font-size: 30px;
    font-weight: 700;
    line-height: 1.35;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 12px;
    color: var(--el-text-color-secondary);
    font-size: 13px;
  }

  .summary {
    margin: 22px 0;
    color: var(--el-text-color-regular);
    line-height: 1.8;
  }

  .rich-content {
    color: var(--el-text-color-primary);
    line-height: 1.9;

    :deep(img) {
      max-width: 100%;
      border-radius: 8px;
    }
  }
</style>
