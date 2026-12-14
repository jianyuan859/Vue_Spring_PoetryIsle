<template>
  <div class="infinity-decoration infinity-1">∞</div>
  <div class="infinity-decoration infinity-2">∞</div>
  <div class="infinity-decoration infinity-3">∞</div>
  <div class="infinity-decoration infinity-4">∞</div>

  <div id="sunset"></div>
  <div id="stars" ref="starsEl"></div>

  <div class="cloud cloud-1"><div></div><div></div><div></div></div>
  <div class="cloud cloud-2"><div></div><div></div><div></div></div>
  <div class="cloud cloud-3"><div></div><div></div><div></div></div>

  <div id="moon"></div>

  <main class="content-container">
    <router-view />

    <div class="publication-info">
      <div class="heartbeat-text">
        愿诗意永存&nbsp;&nbsp;
        <span class="heartbeat-symbol">∞</span>
        &nbsp;&nbsp;爱意不朽
      </div>
      <div class="author-line">2025｜23 刘佳英</div>
    </div>
  </main>

  <NavBar />
  <AgentSprite />
  <AuthModal />
  <PostEditor />
  <CommentDrawer />
  <ToastHost />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import AgentSprite from './components/AgentSprite.vue'
import AuthModal from './components/AuthModal.vue'
import PostEditor from './components/PostEditor.vue'
import CommentDrawer from './components/CommentDrawer.vue'
import ToastHost from './components/ToastHost.vue'

const starsEl = ref(null)

const STAR_COUNT = 900
const STAR_COLORS = ['#ffd1dc', '#f8bbd0', '#e1bee7', '#d1c4e9', '#c5cae9', '#f3e5f5', '#ffccdd', '#ffebee']

function createStars() {
  if (!starsEl.value) return
  const fragment = document.createDocumentFragment()
  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('div')
    star.classList.add('star')
    const size = Math.random() * 1.8 + 0.3
    star.style.left = `${Math.random() * 100}%`
    star.style.top = `${Math.random() * 100}%`
    star.style.width = `${size}px`
    star.style.height = `${size}px`
    star.style.backgroundColor = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
    star.style.setProperty('--duration', `${Math.random() * 5 + 2}s`)
    fragment.appendChild(star)
  }
  starsEl.value.innerHTML = ''
  starsEl.value.appendChild(fragment)
}

onMounted(createStars)
</script>
