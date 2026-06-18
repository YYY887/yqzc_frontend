import request from '@/utils/http'

/**
 * 登录
 * @param params 登录参数
 * @returns 登录响应
 */
export function fetchLogin(params: Api.Auth.LoginParams) {
  return request.post<Api.Auth.LoginResponse>({
    url: '/api/v1/auth/login',
    data: {
      username: params.username || params.userName,
      password: params.password
    }
    // showSuccessMessage: true // 显示成功消息
    // showErrorMessage: false // 不显示错误消息
  })
}

/**
 * 获取用户信息
 * @returns 用户信息
 */
export function fetchGetUserInfo() {
  return request.get<Api.Auth.UserInfo>({
    url: '/api/v1/user/info'
    // 自定义请求头
    // headers: {
    //   'X-Custom-Header': 'your-custom-value'
    // }
  })
}

export interface UserInfoUpdateDTO {
  realName?: string
  gender?: number
  avatar?: string
  email?: string
  phone?: string
  birthday?: string
}

/**
 * 更新当前用户信息
 */
export function fetchUpdateUserInfo(data: UserInfoUpdateDTO) {
  return request.put<Api.Auth.UserInfo>({
    url: '/api/v1/user/info',
    data,
    showSuccessMessage: true
  })
}

/**
 * 注册
 * @param data 注册参数
 */
export function fetchRegister(data: Api.Auth.RegisterParams) {
  return request.post<number>({
    url: '/api/v1/auth/register',
    data,
    showSuccessMessage: true
  })
}
