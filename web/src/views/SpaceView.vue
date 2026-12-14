<template>
  <div id="page-myspace" class="page active">
    <div class="page-title">
      <h1 class="romantic-title gradient-text">私人诗宇宙</h1>
      <p class="muted">这里，时间只属于你</p>
    </div>

    <div class="card profile-card">
      <div class="profile-header">
        <div class="avatar-wrap">
          <img :src="normalizeAvatar(user?.avatar)" alt="用户头像" />
          <label v-if="isLogin" class="avatar-upload" title="更换头像">
            ✎
            <input type="file" accept="image/*" hidden @change="onAvatarChange" />
          </label>
        </div>
        <div>
          <h2>{{ user?.nickname || '未登录' }}</h2>
          <p class="muted">{{ user?.bio || (isLogin ? '写下你的诗意故事' : '登录后可管理投稿') }}</p>
          <div class="profile-bio-edit">
            <span v-if="isLogin && !bioEditing" class="edit-hint" @click="startEditBio">编写自己的个性签名</span>
            <input
              v-if="isLogin && bioEditing"
              v-model.trim="bioInput"
              type="text"
              class="bio-input"
              placeholder="输入你的个性签名..."
              @blur="saveBio"
              @keydown.enter.prevent="saveBio"
            />
          </div>
        </div>
        <div class="profile-actions">
          <button v-if="!isLogin" class="btn gradient-btn" @click="openAuth('login')">登录</button>
          <button v-else class="btn secondary" @click="logout">登出</button>
        </div>
      </div>
    </div>

    <div class="grid stats-grid mt-30">
      <div class="card text-center">
        <div class="stat-icon">📚</div>
        <div class="stat-number">{{ myStories.length }}</div>
        <div class="muted">我的故事</div>
      </div>
      <div class="card text-center">
        <div class="stat-icon">✍️</div>
        <div class="stat-number">{{ myPoems.length }}</div>
        <div class="muted">我的诗作</div>
      </div>
      <div class="card text-center">
        <div class="stat-icon">❤️</div>
        <div class="stat-number">{{ stats.likeCount || 0 }}</div>
        <div class="muted">获得喜欢</div>
      </div>
    </div>

    <div class="card mt-30">
      <div class="section-header">
        <h3>📖 我的故事</h3>
        <button class="btn gradient-btn small" @click="openPost('story')">+ 新故事</button>
      </div>
      <p v-if="!isLogin" class="muted text-center">请先登录查看你的投稿</p>
      <p v-else-if="!myStories.length" class="muted text-center">还没有发布过故事</p>
      <div v-for="story in myStories" :key="story.id">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:rgba(255,255,255,0.05);border-radius:12px;margin-bottom:8px;">
          <div>
            <div style="font-weight:600;">{{ story.title || '无题' }}</div>
            <div class="muted" style="font-size:12px;margin-top:2px;">
              {{ story.tag || '心事' }} · {{ relativeTime(story.createdAt) }}
            </div>
          </div>
          <button class="btn secondary" @click="openComments(story)">阅读</button>
        </div>
      </div>
    </div>

    <div class="card mt-20">
      <div class="section-header">
        <h3>✍️ 我的诗作</h3>
        <button class="btn gradient-btn small" @click="openPost('poem')">+ 新诗作</button>
      </div>
      <p v-if="!isLogin" class="muted text-center">请先登录查看你的投稿</p>
      <p v-else-if="!myPoems.length" class="muted text-center">还没有发布过诗作</p>
      <div v-for="poem in myPoems" :key="poem.id">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:rgba(255,255,255,0.05);border-radius:12px;margin-bottom:8px;">
          <div>
            <pre style="margin:0;font-size:13px;white-space:pre-wrap;">{{ poem.content }}</pre>
            <div class="muted" style="font-size:12px;margin-top:4px;">
              ❤ {{ poem.likeCount }} · {{ relativeTime(poem.createdAt) }}
            </div>
          </div>
          <button class="btn gradient-btn small" @click="toggleLike(poem)">点赞</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { postApi } from '../api'
import { useUser } from '../store/user'
import { ui, openComments, notify, bump } from '../store/ui'
import { relativeTime } from '../utils/format'
import { fileToAvatar } from '../utils/image'
import { DEFAULT_AVATAR, normalizeAvatar } from '../utils/avatar'

const { state, isLogin, logout, updateProfile, openPost, openAuth } = useUser()

const user = computed(() => state.user)
const myPosts = ref([])
const stats = ref({ likeCount: 0 })
const bioInput = ref('')
const bioEditing = ref(false)

const myStories = computed(() => myPosts.value.filter((p) => p.type === 'story'))
const myPoems = computed(() => myPosts.value.filter((p) => p.type === 'poem'))

watch(
  () => state.user,
  (value) => {
    bioInput.value = value?.bio || ''
    bioEditing.value = false
  },
  { immediate: true }
)

async function loadMine() {
  if (!isLogin.value) {
    myPosts.value = []
    stats.value = { likeCount: 0 }
    return
  }
  try {
    const [page, stat] = await Promise.all([postApi.mine({ page: 1, size: 100 }), postApi.stats()])
    myPosts.value = page.list
    stats.value = stat
  } catch (e) {
    notify(e.message, 'error')
  }
}

function startEditBio() {
  bioEditing.value = true
}

async function saveBio() {
  if (!bioEditing.value) return
  bioEditing.value = false
  const newBio = (bioInput.value || '').trim()
  if (newBio === (user.value?.bio || '')) return
  try {
    await updateProfile({
      nickname: user.value?.nickname,
      bio: newBio,
      avatar: normalizeAvatar(user.value?.avatar)
    })
    notify('个性签名已更新', 'success')
  } catch (e) {
    notify(e.message, 'error')
  }
}

async function onAvatarChange(event) {
  const file = event.target.files && event.target.files[0]
  event.target.value = ''
  if (!file) return
  try {
    const dataUrl = await fileToAvatar(file)
    await updateProfile({
      nickname: user.value?.nickname,
      bio: user.value?.bio || '',
      avatar: dataUrl
    })
    notify('头像已更新', 'success')
  } catch (e) {
    notify(e.message || '头像上传失败', 'error')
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

watch(() => ui.refreshKey, loadMine)
watch(isLogin, loadMine)

onMounted(loadMine)
</script>
