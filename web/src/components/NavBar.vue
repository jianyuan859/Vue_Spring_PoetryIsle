<template>
  <nav class="navbar">
    <div class="logo-search-container">
      <div class="logo-container" @click="go('/')">
        <div class="logo">∞+</div>
        <div class="brand-name">诗行</div>
        <div class="brand-sub">Poetry Isle</div>
      </div>

      <div class="search-box">
        <div class="search-icon">🔍</div>
        <input
          v-model="keyword"
          class="search-input"
          placeholder="搜索故事 / 诗歌 / 标签"
          @input="onInput"
          @focus="open = true"
        />
        <div v-if="open && keyword" class="search-results-dropdown active">
          <div v-if="loading" class="search-no-results">搜索中…</div>
          <div v-else-if="!results.length" class="search-no-results">没有找到相关内容</div>
          <div
            v-for="hit in results"
            :key="hit.id"
            class="search-result-item"
            @click="openHit(hit)"
          >
            <div class="hit-title">
              <strong>{{ hit.title || '无题' }}</strong>
              <span class="muted"> · {{ hit.authorNickname || '佚名' }}</span>
            </div>
            <div class="muted hit-snippet">{{ hit.snippet }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="nav-buttons-center">
      <button
        v-for="item in navs"
        :key="item.path"
        class="nav-btn"
        :class="{ active: isActive(item.path) }"
        @click="go(item.path)"
      >
        <i>{{ item.icon }}</i>
        <span>{{ item.label }}</span>
      </button>
    </div>

    <div class="nav-right-section">
      <button v-if="!isLogin" class="login-btn gradient-btn" @click="openAuth('login')">
        登录
      </button>
      <button v-else class="logout-btn" @click="onLogout">退出登录</button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUser } from '../store/user'
import { searchApi, postApi } from '../api'
import { notify, openComments } from '../store/ui'

const router = useRouter()
const route = useRoute()
const { isLogin, openAuth, logout } = useUser()

const navs = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/story', label: '故事与诗', icon: '📚' },
  { path: '/handbook', label: '手账', icon: '📖' },
  { path: '/healing', label: '疗愈角', icon: '❤️' },
  { path: '/space', label: '我的空间', icon: '👤' }
]

const keyword = ref('')
const results = ref([])
const loading = ref(false)
const open = ref(false)
let timer = null

function isActive(path) {
  return route.path === path
}

function go(path) {
  router.push(path)
}

function onInput() {
  clearTimeout(timer)
  open.value = true
  const q = keyword.value.trim()
  if (!q) {
    results.value = []
    return
  }
  loading.value = true
  timer = setTimeout(async () => {
    try {
      results.value = await searchApi.search(q, 8)
    } catch (e) {
      results.value = []
    } finally {
      loading.value = false
    }
  }, 260)
}

async function openHit(hit) {
  try {
    const post = await postApi.detail(hit.id)
    openComments(post)
    router.push(hit.type === 'story' ? '/story' : '/')
  } catch (e) {
    notify(e.message, 'error')
  }
  open.value = false
  keyword.value = ''
}

function onLogout() {
  logout()
  notify('已退出登录，诗诗会把今天的陪伴记在心里', 'success')
  router.push('/')
}

function onDocumentClick(e) {
  if (!e.target.closest('.search-box')) open.value = false
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))
</script>
