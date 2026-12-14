import axios from 'axios'

/**
 * 统一的请求实例。
 * - 浏览器里默认走 /api（由 Vite 代理到 8080）
 * - 打包成 App 后没有代理，用 .env.capacitor 里的 VITE_API_BASE 指向真实后端
 * - 自动带上 Authorization: Bearer <token>
 * - 后端统一返回 { code, message, data }，这里把 data 直接抛给调用方
 * - code=401 时清掉本地登录态，由页面引导重新登录
 */
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 30000
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('poetry_isle_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => {
    const body = response.data
    if (body && typeof body === 'object' && 'code' in body) {
      if (body.code === 0) {
        return body.data
      }
      if (body.code === 401) {
        localStorage.removeItem('poetry_isle_token')
        localStorage.removeItem('poetry_isle_user')
      }
      const error = new Error(body.message || '请求失败')
      error.code = body.code
      return Promise.reject(error)
    }
    return body
  },
  (error) => {
    const message = error.response?.data?.message || error.message || '网络开小差了'
    const wrapped = new Error(message)
    wrapped.code = error.response?.status
    return Promise.reject(wrapped)
  }
)

export default http
