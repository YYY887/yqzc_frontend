<!-- 文章分类管理 -->
<template>
  <div class="article-category-page art-full-height">
    <ElCard class="art-table-card">
      <ArtTableHeader :loading="loading" @refresh="loadData">
        <template #left>
          <ElButton @click="openDialog()" v-ripple>新增分类</ElButton>
        </template>
      </ArtTableHeader>

      <ElTable
        :data="categories"
        v-loading="loading"
        row-key="categoryId"
        default-expand-all
        stripe
      >
        <ElTableColumn prop="categoryName" label="分类名称" min-width="180" />
        <ElTableColumn prop="categoryCode" label="分类编码" min-width="160">
          <template #default="{ row }">{{ row.categoryCode || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn prop="articleCount" label="文章数" width="100">
          <template #default="{ row }">{{ row.articleCount || 0 }}</template>
        </ElTableColumn>
        <ElTableColumn prop="sortOrder" label="排序" width="90" />
        <ElTableColumn label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" @click="openDialog(row as CategoryInfo)">编辑</ElButton>
            <ElButton link type="danger" @click="remove(row as CategoryInfo)">删除</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>
    </ElCard>

    <ElDialog
      v-model="dialogVisible"
      :title="currentId ? '编辑分类' : '新增分类'"
      width="560px"
      align-center
      @close="resetForm"
    >
      <ElForm :model="form" label-width="96px">
        <ElFormItem label="上级分类">
          <ElTreeSelect
            v-model="form.parentId"
            :data="treeOptions"
            :props="{ label: 'categoryName', children: 'children' }"
            check-strictly
            clearable
            node-key="categoryId"
            placeholder="请选择上级分类"
          />
        </ElFormItem>
        <ElFormItem label="分类名称" required>
          <ElInput v-model="form.categoryName" placeholder="请输入分类名称" />
        </ElFormItem>
        <ElFormItem label="分类编码" required>
          <ElInput v-model="form.categoryCode" placeholder="请输入分类编码" />
        </ElFormItem>
        <ElFormItem label="图标">
          <ElSelect v-model="form.icon" class="w-full" filterable clearable placeholder="请选择图标">
            <ElOption
              v-for="icon in iconOptions"
              :key="icon.value"
              :label="icon.label"
              :value="icon.value"
            >
              <div class="icon-option">
                <ArtSvgIcon :icon="icon.value" />
                <span>{{ icon.label }}</span>
              </div>
            </ElOption>
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="排序">
          <ElInputNumber v-model="form.sortOrder" :min="0" class="w-full" />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="dialogVisible = false">取消</ElButton>
        <ElButton type="primary" :loading="saving" @click="save">保存</ElButton>
      </template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage, ElMessageBox } from 'element-plus'
  import {
    createCategory,
    deleteCategory,
    fetchCategoryTree,
    updateCategory,
    type CategoryForm,
    type CategoryInfo
  } from '@/api/content'

  defineOptions({ name: 'ArticleCategory' })

  const loading = ref(false)
  const saving = ref(false)
  const dialogVisible = ref(false)
  const currentId = ref<number>()
  const categories = ref<CategoryInfo[]>([])
  const iconOptions = [
    { label: '产品中心', value: 'solar:box-bold-duotone' },
    { label: '公告资讯', value: 'solar:document-text-bold-duotone' },
    { label: '新闻动态', value: 'solar:letter-bold-duotone' },
    { label: '解决方案', value: 'solar:lightbulb-bold-duotone' },
    { label: '帮助文档', value: 'solar:book-bold-duotone' },
    { label: '企业服务', value: 'solar:buildings-bold-duotone' },
    { label: '技术支持', value: 'solar:settings-bold-duotone' },
    { label: '默认分类', value: 'solar:folder-bold-duotone' }
  ]

  const form = reactive<CategoryForm>({
    parentId: 0,
    categoryName: '',
    categoryCode: '',
    icon: '',
    sortOrder: 0
  })

  const treeOptions = computed(() => [
    { categoryId: 0, categoryName: '顶级分类', children: categories.value }
  ])

  const loadData = async () => {
    loading.value = true
    try {
      categories.value = await fetchCategoryTree()
    } finally {
      loading.value = false
    }
  }

  const resetForm = () => {
    currentId.value = undefined
    Object.assign(form, {
      parentId: 0,
      categoryName: '',
      categoryCode: '',
      icon: '',
      sortOrder: 0
    })
  }

  const openDialog = (row?: CategoryInfo) => {
    currentId.value = row?.categoryId
    Object.assign(form, {
      parentId: row?.parentId ?? 0,
      categoryName: row?.categoryName || '',
      categoryCode: row?.categoryCode || '',
      icon: row?.icon || '',
      sortOrder: row?.sortOrder ?? 0
    })
    dialogVisible.value = true
  }

  const save = async () => {
    if (!form.categoryName || !form.categoryCode) {
      ElMessage.warning('请填写分类名称和分类编码')
      return
    }

    saving.value = true
    try {
      currentId.value ? await updateCategory(currentId.value, form) : await createCategory(form)
      dialogVisible.value = false
      await loadData()
    } finally {
      saving.value = false
    }
  }

  const remove = async (row: CategoryInfo) => {
    await ElMessageBox.confirm(`确定删除分类“${row.categoryName}”吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await deleteCategory(row.categoryId)
    await loadData()
  }

  onMounted(loadData)
</script>

<style lang="scss" scoped>
  .article-category-page {
    min-height: 100%;
  }

  .icon-option {
    display: flex;
    gap: 8px;
    align-items: center;
  }
</style>
