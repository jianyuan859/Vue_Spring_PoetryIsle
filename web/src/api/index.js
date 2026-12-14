import http from './http'

export const authApi = {
  register: (data) => http.post('/auth/register', data),
  login: (data) => http.post('/auth/login', data),
  me: () => http.get('/auth/me'),
  updateProfile: (data) => http.put('/auth/profile', data)
}

export const postApi = {
  list: (params) => http.get('/posts', { params }),
  mine: (params) => http.get('/posts/mine', { params }),
  stats: () => http.get('/posts/stats'),
  detail: (id) => http.get(`/posts/${id}`),
  create: (data) => http.post('/posts', data),
  update: (id, data) => http.put(`/posts/${id}`, data),
  remove: (id) => http.delete(`/posts/${id}`),
  like: (id) => http.post(`/posts/${id}/like`),
  comments: (id) => http.get(`/posts/${id}/comments`),
  addComment: (id, content) => http.post(`/posts/${id}/comments`, { content })
}

export const treeHoleApi = {
  list: (limit = 20) => http.get('/treehole', { params: { limit } }),
  add: (content) => http.post('/treehole', { content })
}

export const noteApi = {
  month: (year, month) => http.get('/notes', { params: { year, month } }),
  save: (date, data) => http.put(`/notes/${date}`, data)
}

export const searchApi = {
  search: (q, limit = 10) => http.get('/search', { params: { q, limit } })
}

export const agentApi = {
  state: () => http.get('/agent/state'),
  heartbeat: (seconds = 60) => http.post('/agent/heartbeat', { seconds }),
  outfit: (outfit) => http.put('/agent/outfit', { outfit }),
  chat: (message) => http.post('/agent/chat', { message })
}
