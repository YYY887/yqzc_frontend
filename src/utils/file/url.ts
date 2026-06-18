const { VITE_API_URL, VITE_API_PROXY_URL } = import.meta.env

const apiOrigin = VITE_API_URL && VITE_API_URL !== '/' ? VITE_API_URL : VITE_API_PROXY_URL

export const resolveFileUrl = (url?: string) => {
  if (!url) return ''
  if (/^(https?:)?\/\//.test(url) || url.startsWith('data:') || url.startsWith('blob:')) return url

  const origin = String(apiOrigin || '').replace(/\/$/, '')
  const path = url.startsWith('/') ? url : `/${url}`

  return origin ? `${origin}${path}` : url
}
