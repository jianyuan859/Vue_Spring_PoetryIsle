import { reactive, computed } from 'vue'
import { authApi, agentApi } from '../api'

/**
 * 极简全局状态（不引入 Pinia，减少依赖）
 */
const state = reactive({
  token: localStorage.getItem('poetry_isle_token') || '',
  user: JSON.parse(localStorage.getItem('poetry_isle_user') || 'null'),
  agent: null,
  authVisible: false,
  authMode: 'login',
  postVisible: false,
  postType: 'poem'
})

function persist() {
  if (state.token) {
    localStorage.setItem('poetry_isle_token', state.token)
  } else {
    localStorage.removeItem('poetry_isle_token')
  }
  if (state.user) {
    localStorage.setItem('poetry_isle_user', JSON.stringify(state.user))
  } else {
    localStorage.removeItem('poetry_isle_user')
  }
}

export function useUser() {
  const isLogin = computed(() => !!state.token && !!state.user)

  async function login(form) {
    const data = await authApi.login(form)
    state.token = data.token
    state.user = data.user
    persist()
    refreshAgent()
    return data
  }

  async function register(form) {
    const data = await authApi.register(form)
    state.token = data.token
    state.user = data.user
    persist()
    refreshAgent()
    return data
  }

  function logout() {
    state.token = ''
    state.user = null
    state.agent = null
    persist()
  }

  async function refreshMe() {
    if (!state.token) return null
    try {
      const user = await authApi.me()
      state.user = user
      persist()
      return user
    } catch (e) {
      if (e.code === 401) logout()
      return null
    }
  }

  async function refreshAgent() {
    try {
      state.agent = await agentApi.state()
    } catch (e) {
      state.agent = null
    }
    return state.agent
  }

  async function updateProfile(payload) {
    const user = await authApi.updateProfile(payload)
    state.user = user
    persist()
    return user
  }

  function openAuth(mode = 'login') {
    state.authMode = mode
    state.authVisible = true
  }

  function closeAuth() {
    state.authVisible = false
  }

  function openPost(type = 'poem') {
    if (!isLogin.value) {
      openAuth('login')
      return
    }
    state.postType = type
    state.postVisible = true
  }

  function closePost() {
    state.postVisible = false
  }

  return {
    state,
    isLogin,
    login,
    register,
    logout,
    refreshMe,
    refreshAgent,
    updateProfile,
    openAuth,
    closeAuth,
    openPost,
    closePost
  }
}
