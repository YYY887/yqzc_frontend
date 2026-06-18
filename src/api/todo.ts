import request from '@/utils/http'

export interface TodoItem {
  todoId: number
  title: string
  content?: string
  priority?: number
  status: number
  creatorId?: number
  assigneeId?: number
  dueDate?: string
  createTime?: string
}

export interface TodoForm {
  title: string
  content?: string
  priority?: number
  status?: number
  assigneeId?: number
  dueDate?: string
}

export interface TodoPage {
  total: number
  list: TodoItem[]
  pageNum: number
  pageSize: number
  pages: number
}

export const fetchTodoDetail = (todoId: number | string) => {
  return request.get<TodoItem>({
    url: `/api/v1/todo/${todoId}`
  })
}

export const createTodo = (data: TodoForm) => {
  return request.post<number>({
    url: '/api/v1/todo',
    data,
    showSuccessMessage: true
  })
}

export const updateTodo = (todoId: number | string, data: TodoForm) => {
  return request.put<void>({
    url: `/api/v1/todo/${todoId}`,
    data,
    showSuccessMessage: true
  })
}

export const deleteTodo = (todoId: number | string) => {
  return request.del<void>({
    url: `/api/v1/todo/${todoId}`,
    showSuccessMessage: true
  })
}

export const fetchMyTodos = (params: { page?: number; size?: number } = {}) => {
  return request.get<TodoPage>({
    url: '/api/v1/todo/my',
    params
  })
}

export const fetchAssignedTodos = (params: { page?: number; size?: number } = {}) => {
  return request.get<TodoPage>({
    url: '/api/v1/todo/assigned',
    params
  })
}
