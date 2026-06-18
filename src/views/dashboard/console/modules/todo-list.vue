<template>
  <div class="art-card p-5 mb-5 max-sm:mb-4">
    <div class="art-card-header">
      <div class="title">
        <h4>待办事项</h4>
        <p>待处理<span class="text-danger">{{ pendingCount }}</span></p>
      </div>
      <ElButton size="small" @click="router.push('/todo/list')" v-ripple>管理</ElButton>
    </div>

    <div class="todo-strip" v-loading="loading">
      <ElEmpty v-if="!list.length" description="暂无待办" />
      <button
        v-for="item in list"
        :key="item.todoId"
        type="button"
        class="todo-item"
        :class="{ completed: item.status === 1 }"
        @click="router.push('/todo/list')"
      >
        <span class="dot" :class="[`priority-${item.priority || 2}`, { completed: item.status === 1 }]"></span>
        <span class="title-text">{{ item.title }}</span>
        <span class="date-text">{{ formatDate(item.dueDate || item.createTime) }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { fetchMyTodos, type TodoItem } from '@/api/todo'

  const router = useRouter()
  const loading = ref(false)
  const list = ref<TodoItem[]>([])
  const pendingCount = computed(() => list.value.filter((item) => item.status !== 1).length)

  const formatDate = (value?: string) => {
    if (!value) return '-'
    return value.replace('T', ' ').slice(0, 16)
  }

  const loadTodos = async () => {
    loading.value = true
    try {
      const data = await fetchMyTodos({ page: 1, size: 6 })
      list.value = data.list || []
    } finally {
      loading.value = false
    }
  }

  onMounted(loadTodos)
</script>

<style lang="scss" scoped>
  .todo-strip {
    display: grid;
    gap: 8px;
    min-height: 72px;
  }

  .todo-item {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px;
    align-items: center;
    width: 100%;
    padding: 9px 10px;
    color: var(--el-text-color-primary);
    text-align: left;
    cursor: pointer;
    background: var(--el-fill-color-light);
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;

    &:hover {
      border-color: var(--el-border-color);
      background: var(--el-bg-color);
    }
  }

  .todo-item.completed {
    color: var(--el-color-success);
    background: var(--el-color-success-light-9);
    border-color: color-mix(in srgb, var(--el-color-success) 16%, var(--el-border-color-lighter));
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--el-color-primary);
  }

  .dot.completed {
    background: var(--el-color-success);
  }

  .priority-1 {
    background: var(--el-color-success);
  }

  .priority-3 {
    background: var(--el-color-danger);
  }

  .title-text,
  .date-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .date-text {
    color: var(--el-text-color-secondary);
    font-size: 12px;
  }
</style>
