<template>
  <div id="page-storypoem" class="page active storypoem-page">
    <div class="page-title">
      <h1 class="romantic-title gradient-text">诗名为爱</h1>
      <p class="muted">用笔描绘出爱的轮廓</p>
    </div>

    <div class="card archive-head">
      <div>
        <h2>📁情话档案馆</h2>
        <p class="muted">每份心动都被装订成册，等候共鸣的回音</p>
      </div>
      <button class="btn gradient-btn" @click="openPost('poem')">✍️ 投稿创作</button>
    </div>

    <h3 class="storypoem-section-title gradient-text">🎨 精选三行情诗</h3>
    <p class="text-center muted" style="margin-bottom: 30px">
      点赞最多的前 5 首诗歌，点击爱心支持你喜欢的作品
    </p>
    <div id="poem-3d-stage" class="poem-3d-stage">
      <div v-for="poem in topPoems" :key="poem.id" class="poem-box">
        <div class="poem-card-3d" @click="openComments(poem)">
          <pre>{{ poem.content }}</pre>
          <div class="card-footer-3d">
            <span class="title-author">✍️ {{ poem.authorNickname }}</span>
            <span class="vote-count">{{ poem.likeCount }}</span>
            <button class="like-btn" :class="{ liked: poem.liked }" @click.stop="toggleLike(poem)">
              {{ poem.liked ? '❤' : '🤍' }}
            </button>
          </div>
        </div>
      </div>
      <p v-if="!topPoems.length" class="muted text-center">还没有诗，等你投稿。</p>
    </div>

    <h3 class="storypoem-section-title gradient-text" style="margin-top: 80px">✨ 暖心故事环</h3>
    <p class="text-center muted" style="margin-bottom: 30px">点赞最多的前 5 个故事，自动旋转展示</p>
    <div
      id="story-ring-container"
      class="perspective-container"
      @mouseenter="paused = true"
      @mouseleave="paused = false"
    >
      <div class="story-ring-track" :style="{ transform: `rotateY(${rotation}deg)` }">
        <div
          v-for="(story, index) in topStories"
          :key="story.id"
          class="story-col"
          :style="{ transform: `rotateY(${ringStep * index}deg) translateZ(320px)` }"
        >
          <img v-if="story.imageUrl" :src="story.imageUrl" alt="故事配图" />
          <h4>{{ story.title || '无题' }}</h4>
          <p class="preview">{{ excerpt(story.content, 80) }}</p>
          <div class="meta">❤ {{ story.likeCount }} · by {{ story.authorNickname }}</div>
          <span class="tag">{{ story.tag || '心事' }}</span>
          <button class="read-btn" @click="openComments(story)">展开</button>
        </div>
      </div>
      <p v-if="!topStories.length" class="muted text-center">故事环还在等第一个故事。</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { postApi } from '../api'
import { useUser } from '../store/user'
import { ui, openComments, notify, bump } from '../store/ui'
import { excerpt } from '../utils/format'

const { isLogin, openAuth, openPost } = useUser()

const topPoems = ref([])
const topStories = ref([])
const rotation = ref(0)
const paused = ref(false)
let rafId = null

const ringStep = computed(() => (topStories.value.length ? 360 / topStories.value.length : 0))

async function load() {
  try {
    const [poemPage, storyPage] = await Promise.all([
      postApi.list({ type: 'poem', sort: 'hot', page: 1, size: 5 }),
      postApi.list({ type: 'story', sort: 'hot', page: 1, size: 5 })
    ])
    topPoems.value = poemPage.list
    topStories.value = storyPage.list
  } catch (e) {
    notify(e.message, 'error')
  }
}

async function toggleLike(poem) {
  if (!isLogin.value) {
    openAuth('login')
    return
  }
  try {
    const result = await postApi.like(poem.id)
    poem.liked = result.liked
    poem.likeCount = result.likeCount
    bump()
  } catch (e) {
    notify(e.message, 'error')
  }
}

function loop() {
  if (!paused.value) {
    rotation.value += 0.12
    if (rotation.value > 360) rotation.value -= 360
  }
  rafId = requestAnimationFrame(loop)
}

watch(() => ui.refreshKey, load)

onMounted(() => {
  load()
  rafId = requestAnimationFrame(loop)
})

onUnmounted(() => cancelAnimationFrame(rafId))
</script>
