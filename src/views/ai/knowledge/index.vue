<!-- AI知识库配置页面 -->
<template>
  <div class="ai-knowledge-page art-full-height">
    <ArtSearchBar
      v-model="searchForm"
      :items="searchItems"
      :show-expand="false"
      @reset="reset"
      @search="search"
    />

    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="load">
        <template #left>
          <ElButton type="primary" @click="openDialog()" v-ripple>新增知识</ElButton>
        </template>
      </ArtTableHeader>

      <ElTable :data="list" row-key="id" stripe>
        <ElTableColumn prop="title" label="标题" min-width="180" show-overflow-tooltip />
        <ElTableColumn prop="category" label="分类" width="120">
          <template #default="{ row }">{{ row.category || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn prop="tags" label="标签" min-width="160" show-overflow-tooltip>
          <template #default="{ row }">{{ row.tags || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn prop="priority" label="优先级" width="90">
          <template #default="{ row }">{{ row.priority ?? 0 }}</template>
        </ElTableColumn>
        <ElTableColumn prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">{{ row.createTime || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" @click="openDialog(row as AiKnowledgeItem)">编辑</ElButton>
            <ElButton link type="danger" @click="remove(row as AiKnowledgeItem)">删除</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>

      <div class="pagination">
        <ElPagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="load"
          @current-change="load"
        />
      </div>
    </ElCard>

    <ElDialog
      v-model="dialogVisible"
      :title="currentId ? '编辑知识' : '新增知识'"
      width="640px"
      align-center
      @close="resetForm"
    >
      <ElForm :model="form" label-width="90px">
        <ElFormItem label="标题" required>
          <ElInput v-model="form.title" placeholder="请输入知识标题" />
        </ElFormItem>
        <ElFormItem label="分类">
          <ElInput v-model="form.category" placeholder="请输入分类" />
        </ElFormItem>
        <ElFormItem label="标签">
          <ElInput v-model="form.tags" placeholder="多个标签用逗号分隔" />
        </ElFormItem>
        <ElFormItem label="优先级">
          <ElInputNumber v-model="form.priority" :min="0" class="w-full" />
        </ElFormItem>
        <ElFormItem label="内容" required>
          <ElInput
            v-model="form.content"
            type="textarea"
            :rows="8"
            placeholder="请输入知识内容"
          />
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
    createAiKnowledge,
    deleteAiKnowledge,
    fetchAiKnowledgeList,
    updateAiKnowledge,
    type AiKnowledgeForm,
    type AiKnowledgeItem
  } from '@/api/ai-service'

  defineOptions({ name: 'AiKnowledge' })

  const loading = ref(false)
  const saving = ref(false)
  const dialogVisible = ref(false)
  const list = ref<AiKnowledgeItem[]>([])
  const currentId = ref<number>()

  const searchForm = reactive({
    keyword: '',
    category: ''
  })

  const pagination = reactive({
    page: 1,
    size: 10,
    total: 0
  })

  const form = reactive<AiKnowledgeForm>({
    title: '',
    content: '',
    category: '',
    tags: '',
    priority: 0
  })

  const searchItems = computed(() => [
    {
      label: '关键词',
      key: 'keyword',
      type: 'input',
      props: {
        clearable: true,
        placeholder: '标题 / 内容'
      }
    },
    {
      label: '分类',
      key: 'category',
      type: 'input',
      props: {
        clearable: true,
        placeholder: '请输入分类'
      }
    }
  ])

  const getId = (row: AiKnowledgeItem) => Number(row.id || row.knowledgeId || 0)

  const load = async () => {
    loading.value = true
    try {
      const data = await fetchAiKnowledgeList({
        keyword: searchForm.keyword || undefined,
        category: searchForm.category || undefined,
        page: pagination.page,
        size: pagination.size
      })

      list.value = data.list || []
      pagination.total = data.total || 0
    } finally {
      loading.value = false
    }
  }

  const search = () => {
    pagination.page = 1
    load()
  }

  const reset = () => {
    Object.assign(searchForm, {
      keyword: '',
      category: ''
    })
    search()
  }

  const openDialog = (row?: AiKnowledgeItem) => {
    currentId.value = row ? getId(row) : undefined
    Object.assign(form, {
      title: row?.title || '',
      content: row?.content || '',
      category: row?.category || '',
      tags: row?.tags || '',
      priority: row?.priority ?? 0
    })
    dialogVisible.value = true
  }

  const resetForm = () => {
    currentId.value = undefined
    Object.assign(form, {
      title: '',
      content: '',
      category: '',
      tags: '',
      priority: 0
    })
  }

  const save = async () => {
    if (!form.title || !form.content) {
      ElMessage.warning('请填写标题和内容')
      return
    }

    saving.value = true
    try {
      currentId.value ? await updateAiKnowledge(currentId.value, form) : await createAiKnowledge(form)
      ElMessage.success('知识保存成功')
      dialogVisible.value = false
      await load()
    } finally {
      saving.value = false
    }
  }

  const remove = async (row: AiKnowledgeItem) => {
    const id = getId(row)
    if (!id) return

    await ElMessageBox.confirm(`确定删除知识“${row.title}”吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await deleteAiKnowledge(id)
    await load()
  }

  onMounted(load)
</script>

<style lang="scss" scoped>
  .ai-knowledge-page {
    min-height: 100%;
  }

  .pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
</style>
