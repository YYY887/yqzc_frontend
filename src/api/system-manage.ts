import request from '@/utils/http'
import { AppRouteRecord } from '@/types/router'

// 获取用户列表
export function fetchGetUserList(params: Api.SystemManage.UserSearchParams) {
  const { current, size, keyword, status } = params as Api.SystemManage.UserSearchParams & {
    current?: number
    size?: number
  }

  return request.get<Api.SystemManage.UserList>({
    url: '/api/v1/user/list',
    params: {
      keyword,
      status,
      page: current,
      size
    }
  })
}

// 根据 ID 获取用户信息
export function fetchGetUserDetail(userId: number | string) {
  return request.get<Api.SystemManage.UserListItem>({
    url: `/api/v1/user/${userId}`
  })
}

// 获取角色列表
export function fetchGetRoleList() {
  return request.get<Api.SystemManage.RoleListItem[]>({
    url: '/api/v1/permission/role/list'
  })
}

// 获取角色详情
export function fetchGetRoleDetail(roleId: number) {
  return request.get<Api.SystemManage.RoleListItem>({
    url: `/api/v1/permission/role/${roleId}`
  })
}

// 创建角色
export function fetchCreateRole(data: Api.SystemManage.RoleForm) {
  return request.post<number>({
    url: '/api/v1/permission/role',
    data,
    showSuccessMessage: true
  })
}

// 更新角色
export function fetchUpdateRole(roleId: number, data: Api.SystemManage.RoleForm) {
  return request.put<void>({
    url: `/api/v1/permission/role/${roleId}`,
    data,
    showSuccessMessage: true
  })
}

// 删除角色
export function fetchDeleteRole(roleId: number) {
  return request.del<void>({
    url: `/api/v1/permission/role/${roleId}`,
    showSuccessMessage: true
  })
}

// 获取权限树
export function fetchPermissionTree() {
  return request.get<Api.SystemManage.PermissionTreeItem[]>({
    url: '/api/v1/permission/tree'
  })
}

// 获取用户角色列表
export function fetchUserRoles(userId: number) {
  return request.get<Api.SystemManage.RoleListItem[]>({
    url: `/api/v1/permission/user/${userId}/roles`
  })
}

// 为用户分配角色
export function fetchAssignUserRoles(userId: number, roleIds: number[]) {
  return request.post<void>({
    url: `/api/v1/permission/user/${userId}/roles`,
    data: { roleIds },
    showSuccessMessage: true
  })
}

// 获取菜单列表
export function fetchGetMenuList() {
  return request.get<AppRouteRecord[]>({
    url: '/api/v3/system/menus/simple'
  })
}
