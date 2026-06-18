import request from '@/utils/http'

export interface ArticleInfo {
  articleId: number
  title: string
  summary?: string
  content: string
  cover?: string
  categoryId?: number
  categoryName?: string
  authorId?: number
  authorName?: string
  authorAvatar?: string
  tags?: string
  viewCount?: number
  likeCount?: number
  commentCount?: number
  isTop?: number
  isHot?: number
  status: number
  publishTime?: string
  createTime?: string
}

export interface ArticleForm {
  title: string
  summary?: string
  content: string
  cover?: string
  categoryId?: number
  status?: number
}

export interface ArticleAiPayload {
  title?: string
  content: string
}

export interface ArticleListParams {
  keyword?: string
  categoryId?: number
  status?: number
  page?: number
  size?: number
}

export interface ArticlePage {
  total: number
  list: ArticleInfo[]
  pageNum: number
  pageSize: number
  pages: number
}

export interface CategoryInfo {
  categoryId: number
  parentId: number
  categoryName: string
  categoryCode: string
  icon?: string
  sortOrder: number
  articleCount: number
  children?: CategoryInfo[]
}

export interface CategoryForm {
  parentId?: number
  categoryName: string
  categoryCode: string
  icon?: string
  sortOrder?: number
}

export const fetchArticleList = (params: ArticleListParams = {}) => {
  return request.get<ArticlePage>({
    url: '/api/v1/content/article/list',
    params
  })
}

export const fetchArticleDetail = (articleId: number | string) => {
  return request.get<ArticleInfo>({
    url: `/api/v1/content/article/${articleId}`
  })
}

export const createArticle = (data: ArticleForm) => {
  return request.post<number>({
    url: '/api/v1/content/article',
    data,
    showSuccessMessage: true
  })
}

export const updateArticle = (articleId: number | string, data: ArticleForm) => {
  return request.put<void>({
    url: `/api/v1/content/article/${articleId}`,
    data,
    showSuccessMessage: true
  })
}

export const deleteArticle = (articleId: number | string) => {
  return request.del<void>({
    url: `/api/v1/content/article/${articleId}`,
    showSuccessMessage: true
  })
}

export const aiSummaryArticle = (data: ArticleAiPayload) => {
  return request.post<Record<string, unknown>>({
    url: '/api/v1/content/article/ai-summary',
    data
  })
}

export const aiPolishArticle = (data: ArticleAiPayload) => {
  return request.post<Record<string, unknown>>({
    url: '/api/v1/content/article/ai-polish',
    data
  })
}

export const fetchCategoryTree = () => {
  return request.get<CategoryInfo[]>({
    url: '/api/v1/content/category/tree'
  })
}


export const createCategory = (data: CategoryForm) => {
  return request.post<number>({
    url: '/api/v1/content/category',
    data,
    showSuccessMessage: true
  })
}

export const updateCategory = (categoryId: number | string, data: CategoryForm) => {
  return request.put<void>({
    url: `/api/v1/content/category/${categoryId}`,
    data,
    showSuccessMessage: true
  })
}

export const deleteCategory = (categoryId: number | string) => {
  return request.del<void>({
    url: `/api/v1/content/category/${categoryId}`,
    showSuccessMessage: true
  })
}
