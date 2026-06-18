<template>
  <div class="todo-page art-full-height">
    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadTodos">
        <template #left>
          <span class="page-title">待办管理</span>
        </template>
        <template #right>
          <ElButtonGroup>
            <ElButton @click="changeMonth(-1)">上个月</ElButton>
            <ElButton @click="goToday">今天</ElButton>
            <ElButton @click="changeMonth(1)">下个月</ElButton>
          </ElButtonGroup>
          <ElButton type="primary" class="ml-3" @click="openDialog(selectedDate)" v-ripple>
            添加待办
          </ElButton>
        </template>
      </ArtTableHeader>

      <div class="calendar-title">{{ currentYear }} 年 {{ currentMonth + 1 }} 月</div>

      <div class="calendar-grid">
        <div v-for="day in weekDays" :key="day" class="week-cell">{{ day }}</div>
        <button
          v-for="day in calendarDays"
          :key="day.key"
          type="button"
          class="day-cell"
          :class="{ muted: !day.isCurrentMonth, today: day.isToday }"
          @click="openDialog(day.date)"
        >
          <span class="day-number">{{ day.day }}</span>
          <div class="event-list">
            <button
              v-for="todo in day.todos"
              :key="todo.todoId"
              type="button"
              class="event-item"
              :class="[`priority-${todo.priority || 2}`, { completed: todo.status === 1 }]"
              @click.stop="openDialog(day.date, todo)"
            >
              {{ todo.title }}
            </button>
          </div>
        </button>
      </div>
    </ElCard>

    <ElDialog
      v-model="dialogVisible"
      :title="currentTodo ? '编辑待办' : '添加待办'"
      width="520px"
      align-center
      @close="resetForm"
    >
      <ElForm :model="form" label-width="90px">
        <ElFormItem label="待办标题" required>
          <ElInput v-model="form.title" placeholder="请输入待办标题" />
        </ElFormItem>
        <ElFormItem label="内容">
          <ElInput v-model="form.content" type="textarea" :rows="4" placeholder="请输入待办内容" />
        </ElFormItem>
        <ElFormItem label="优先级">
          <ElRadioGroup v-model="form.priority">
            <ElRadio :value="1">普通</ElRadio>
            <ElRadio :value="2">重要</ElRadio>
            <ElRadio :value="3">紧急</ElRadio>
          </ElRadioGroup>
        </ElFormItem>
        <ElFormItem label="状态">
          <ElRadioGroup v-model="form.status">
            <ElRadio :value="0">待处理</ElRadio>
            <ElRadio :value="1">已完成</ElRadio>
          </ElRadioGroup>
        </ElFormItem>
        <ElFormItem label="截止时间">
          <ElDatePicker
            v-model="form.dueDate"
            class="w-full"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="请选择截止时间"
          />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton v-if="currentTodo" type="danger" plain :loading="saving" @click="removeTodo">
          删除
        </ElButton>
        <ElButton @click="dialogVisible = false">取消</ElButton>
        <ElButton type="primary" :loading="saving" @click="saveTodo">保存</ElButton>
      </template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage, ElMessageBox } from 'element-plus'
  import {
    createTodo,
    deleteTodo,
    fetchMyTodos,
    updateTodo,
    type TodoForm,
    type TodoItem
  } from '@/api/todo'

  interface CalendarDay {
    key: string
    date: Date
    day: string
    isCurrentMonth: boolean
    isToday: boolean
    todos: TodoItem[]
  }

  defineOptions({ name: 'TodoList' })

  const weekDays = ['日', '一', '二', '三', '四', '五', '六']
  const loading = ref(false)
  const saving = ref(false)
  const list = ref<TodoItem[]>([])
  const viewDate = ref(new Date())
  const selectedDate = ref(new Date())
  const dialogVisible = ref(false)
  const currentTodo = ref<TodoItem>()
  const form = reactive<TodoForm>({
    title: '',
    content: '',
    priority: 2,
    status: 0,
    dueDate: ''
  })

  const currentYear = computed(() => viewDate.value.getFullYear())
  const currentMonth = computed(() => viewDate.value.getMonth())

  const pad = (value: number) => String(value).padStart(2, '0')
  const toDateKey = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  const normalizeDateKey = (value?: string) => (value ? value.slice(0, 10) : '')

  const calendarDays = computed<CalendarDay[]>(() => {
    const firstDay = new Date(currentYear.value, currentMonth.value, 1)
    const start = new Date(firstDay)
    start.setDate(firstDay.getDate() - firstDay.getDay())
    const todayKey = toDateKey(new Date())

    return Array.from({ length: 42 }).map((_, index) => {
      const date = new Date(start)
      date.setDate(start.getDate() + index)
      const key = toDateKey(date)

      return {
        key,
        date,
        day: pad(date.getDate()),
        isCurrentMonth: date.getMonth() === currentMonth.value,
        isToday: key === todayKey,
        todos: list.value.filter((todo) => normalizeDateKey(todo.dueDate || todo.createTime) === key)
      }
    })
  })

  const loadTodos = async () => {
    loading.value = true
    try {
      const data = await fetchMyTodos({ page: 1, size: 200 })
      list.value = data.list || []
    } finally {
      loading.value = false
    }
  }

  const resetForm = () => {
    currentTodo.value = undefined
    Object.assign(form, {
      title: '',
      content: '',
      priority: 2,
      status: 0,
      dueDate: ''
    })
  }

  const openDialog = (date: Date, todo?: TodoItem) => {
    selectedDate.value = date
    currentTodo.value = todo
    Object.assign(form, {
      title: todo?.title || '',
      content: todo?.content || '',
      priority: todo?.priority || 2,
      status: todo?.status || 0,
      dueDate: todo?.dueDate || `${toDateKey(date)} 09:00:00`
    })
    dialogVisible.value = true
  }

  const saveTodo = async () => {
    if (!form.title) {
      ElMessage.warning('请输入待办标题')
      return
    }

    saving.value = true
    try {
      currentTodo.value ? await updateTodo(currentTodo.value.todoId, form) : await createTodo(form)
      dialogVisible.value = false
      await loadTodos()
    } finally {
      saving.value = false
    }
  }

  const removeTodo = async () => {
    if (!currentTodo.value) return
    await ElMessageBox.confirm('确定删除该待办吗？', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    saving.value = true
    try {
      await deleteTodo(currentTodo.value.todoId)
      dialogVisible.value = false
      await loadTodos()
    } finally {
      saving.value = false
    }
  }

  const changeMonth = (step: number) => {
    viewDate.value = new Date(currentYear.value, currentMonth.value + step, 1)
  }

  const goToday = () => {
    viewDate.value = new Date()
  }

  onMounted(loadTodos)
</script>

<style lang="scss" scoped>
  .todo-page {
    min-height: 100%;
  }

  .page-title {
    color: var(--el-text-color-primary);
    font-weight: 600;
  }

  .calendar-title {
    margin: 12px 0 18px;
    color: var(--el-text-color-primary);
    font-size: 18px;
    font-weight: 600;
  }

  .calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    min-height: calc(100vh - 250px);
    border-top: 1px solid var(--el-border-color-lighter);
    border-left: 1px solid var(--el-border-color-lighter);
  }

  .week-cell,
  .day-cell {
    border-right: 1px solid var(--el-border-color-lighter);
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .week-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 42px;
    color: var(--el-text-color-secondary);
    font-weight: 500;
  }

  .day-cell {
    min-height: 112px;
    padding: 10px;
    color: var(--el-text-color-primary);
    text-align: left;
    cursor: pointer;
    background: var(--el-bg-color);

    &:hover {
      background: var(--el-fill-color-light);
    }

    &.muted {
      color: var(--el-text-color-placeholder);
    }

    &.today {
      background: var(--el-color-primary-light-9);
    }
  }

  .day-number {
    display: block;
    margin-bottom: 8px;
    text-align: right;
  }

  .event-list {
    display: grid;
    gap: 6px;
  }

  .event-item {
    min-width: 0;
    padding: 7px 8px;
    overflow: hidden;
    color: var(--el-color-primary);
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
    cursor: pointer;
    background: var(--el-color-primary-light-9);
    border: none;
    border-radius: 6px;
  }

  .event-item.completed {
    color: var(--el-color-success);
    background: var(--el-color-success-light-9);
  }

  .priority-1 {
    color: var(--el-color-success);
    background: var(--el-color-success-light-9);
  }

  .priority-3 {
    color: var(--el-color-danger);
    background: var(--el-color-danger-light-9);
  }
</style>
