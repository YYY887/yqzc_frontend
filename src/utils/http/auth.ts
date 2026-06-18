/** 生成后端鉴权请求头 */
export function formatAuthorization(token?: string) {
  if (!token) return ''
  return token.startsWith('Bearer ') ? token : `Bearer ${token}`
}
