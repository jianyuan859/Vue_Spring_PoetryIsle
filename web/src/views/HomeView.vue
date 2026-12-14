<template>
  <div id="page-home" class="page active">
    <div class="page-title">
      <h1 class="romantic-title gradient-text">诗之扉页</h1>
      <p class="muted">你爱的人，终将成为你望向世界的眼神</p>
    </div>

    <div class="card welcome-card">
      <h1 class="site-title">
        <span class="intro-emoji">📜🪶</span>
        <span class="intro-text">欢迎来到</span>
        <span class="brand-text">∞ + 诗行</span>
      </h1>
      <p class="mt-10">这里是所有未能说出口的爱，找到的诗的形式；是所有无处安放的情，学会呼吸的方式</p>
    </div>

    <!-- 轮播图 -->
    <div class="card">
      <div class="carousel" id="carousel">
        <div class="slides-container">
          <div
            v-for="(slide, index) in heroSlides"
            :key="'slide' + index"
            class="slide"
            :class="{ active: index === current }"
            @click="nextSlide"
          >
            <img :src="slide.url" :alt="slide.alt" loading="lazy" style="cursor:pointer;width:100%;height:100%;object-fit:cover;">
            <div style="position:absolute;bottom:0;left:0;right:0;padding:20px;background:linear-gradient(to top, rgba(0,0,0,0.8), transparent);color:white;border-radius:0 0 16px 16px;">
              <h3 style="margin:0 0 8px 0;">{{ slide.title }}</h3>
              <p style="margin:0;opacity:0.9;">{{ slide.desc }}</p>
            </div>
          </div>
        </div>
        <div class="carousel-dots">
          <button
            v-for="(slide, index) in heroSlides"
            :key="'dot' + index"
            class="carousel-dot"
            :class="{ active: index === current }"
            @click.stop="goTo(index)"
          ></button>
        </div>
      </div>
    </div>

    <!-- 三行情诗卡片轮播（3D 长廊） -->
    <div class="poem-carousel-section">
      <h3 class="romantic-title poem-title">
        <span class="native-emoji">💫</span> 精选三行情诗
      </h3>
      <div class="carousel-wrapper">
        <div class="carousel-track" id="poem-track">
          <div
            v-for="(poem, index) in carouselPoems"
            :key="poem.id"
            class="poem-card-carousel"
            :class="cardPosition(index)"
            @click="openComments(poem)"
          >
            <pre>{{ poem.content }}</pre>
            <div class="card-footer">
              <div>
                <span class="title-author">✍️ {{ poem.authorNickname }}</span>
                <div class="publish-time">{{ relativeTime(poem.createdAt) }}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="vote-count">{{ poem.likeCount }}</span>
                <button
                  class="like-btn"
                  :class="{ liked: poem.liked }"
                  @click.stop="toggleLike(poem)"
                >{{ poem.liked ? '❤' : '🤍' }}</button>
              </div>
            </div>
          </div>
        </div>
        <button class="nav-btn prev small" @click.stop="goPrev">‹</button>
        <button class="nav-btn next small" @click.stop="goNext">›</button>
      </div>
    </div>

    <!-- 作品墙 -->
    <div class="section-header mt-30">
      <h3 class="romantic-title poem-title"><span class="native-emoji">🖼️</span> 作品墙 · 最新故事</h3>
      <button class="btn gradient-btn small" @click="openPost('story')">+ 写下我的故事</button>
    </div>
    <div id="home-featured" class="grid mt-30">
      <div v-for="story in stories" :key="story.id" class="card" @click="openComments(story)">
        <img
          v-if="story.imageUrl"
          :src="story.imageUrl"
          :alt="story.title || '故事配图'"
          style="width:100%;height:180px;object-fit:cover;border-radius:12px;margin-bottom:16px;"
        >
        <h3 style="margin-bottom:8px;">{{ story.title || '无题' }}</h3>
        <p class="muted" style="margin-bottom:12px;">{{ excerpt(story.content, 100) }}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
          <div>
            <span class="tag">{{ story.tag || '心事' }}</span>
            <div class="muted" style="font-size:12px;margin-top:4px;">
              {{ story.authorNickname }} · {{ relativeTime(story.createdAt) }}
            </div>
          </div>
          <button class="btn secondary" @click.stop="openComments(story)">阅读</button>
        </div>
      </div>
      <div v-if="!stories.length" class="card text-center">
        <h3>✨ 暂无精选故事</h3>
        <p class="muted mt-10">快来分享你的第一个故事吧！</p>
        <button class="btn gradient-btn mt-20" @click="openPost('story')">分享故事</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { postApi } from '../api'
import { useUser } from '../store/user'
import { ui, openComments, notify, bump } from '../store/ui'
import { relativeTime, excerpt } from '../utils/format'

const { isLogin, openAuth, openPost } = useUser()

// 与原站一致的轮播图数据
const heroSlides = [
  {
    url: 'https://picx.zhimg.com/v2-54045f79ec23021a400e975cd19595ea_720w.jpg?source=172ae18b',
    alt: '轮播图1',
    title: '心尖上的诗',
    desc: '爱心裁作纸半张，写满春风与情长'
  },
  {
    url: 'https://n.sinaimg.cn/sinakd20220418s/151/w1080h671/20220418/a792-71f48c5a90afd6ee5aa2dd1ad2c9a416.jpg',
    alt: '轮播图2',
    title: '山风入诗',
    desc: '青山蘸墨写云章，风过林梢诵旧行'
  },
  {
    url: 'https://img.shetu66.com/2023/11/17/1700154640250515.png',
    alt: '轮播图3',
    title: '雾里寻诗',
    desc: '雾锁楼台藏好句，月移花影落诗囊'
  },
  {
    url: 'https://img.alicdn.com/imgextra/i1/1866443983/O1CN01wlL1fQ1fIGLcJ78AS_!!1866443983.jpg_q50s50.jpg_.webp',
    alt: '轮播图4',
    title: '戒痕里的诗',
    desc: '指缝相扣裁岁月，戒痕圈住半句诗'
  },
  {
    url: 'https://aka.doubaocdn.com/l/ESiwd4dCa5',
    alt: '轮播图5',
    title: '落日吻痕',
    desc: '橘海吞尽余晖色，一吻封存暮日诗'
  }
]

const poems = ref([])
const stories = ref([])
const current = ref(0)
let timer = null

// 轮播顺序：与原来的 PoemCarousel.getCarouselOrder 一致
const carouselPoems = computed(() => {
  const list = [...poems.value]
  if (list.length <= 5) {
    return list.length === 5 ? [list[0], list[1], list[4], list[3], list[2]] : list
  }
  const head = list.slice(0, 2)
  const tail = list.slice(2).reverse()
  return [...head, ...tail]
})

const poemIndex = ref(0)

function cardPosition(index) {
  const diff = index - poemIndex.value
  if (diff === 0) return 'active'
  if (diff < 0) return `left-${Math.abs(diff)}`
  return `right-${diff}`
}

function goPrev() {
  if (poemIndex.value > 0) poemIndex.value -= 1
}

function goNext() {
  if (poemIndex.value < carouselPoems.value.length - 1) poemIndex.value += 1
}

function goTo(index) {
  current.value = index
  restart()
}

function nextSlide() {
  current.value = (current.value + 1) % heroSlides.length
  restart()
}

function restart() {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    current.value = (current.value + 1) % heroSlides.length
  }, 5000)
}

async function load() {
  try {
    const [poemPage, storyPage] = await Promise.all([
      postApi.list({ type: 'poem', sort: 'latest', page: 1, size: 5 }),
      postApi.list({ type: 'story', sort: 'latest', page: 1, size: 100 })
    ])
    poems.value = poemPage.list
    stories.value = storyPage.list
    poemIndex.value = Math.floor(poems.value.length / 2)
  } catch (e) {
    notify(e.message || '数据加载失败', 'error')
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

watch(() => ui.refreshKey, load)

onMounted(async () => {
  await load()
  restart()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
