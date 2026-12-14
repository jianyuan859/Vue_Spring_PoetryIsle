<template>
  <transition name="slide">
    <div v-if="ui.comments" class="comment-layer">
      <div class="comment-mask" @click="closeComments"></div>
      <aside class="comment-drawer">
        <header class="comment-head">
          <div>
            <h3>{{ post?.title || (post?.type === 'poem' ? '无题短诗' : '一段故事') }}</h3>
            <p class="muted">{{ post?.authorNickname }} · {{ post?.createdAt }}</p>
          </div>
          <button class="close-comment" @click="closeComments">&times;</button>
        </header>

        <div class="comment-body">
          <pre class="comment-post">{{ post?.content }}</pre>
          <img v-if="post?.imageUrl" :src="post.imageUrl" class="comment-image" alt="配图" />

          <div class="comment-actions">
            <button class="like-btn" :class="{ liked: post?.liked }" @click="toggleLike">
              {{ post?.liked ? '❤' : '🤍' }} {{ post?.likeCount || 0 }}
            </button>
            <span class="muted">{{ comments.length }} 条回响</span>
          </div>

          <div class="comment-list">
            <div v-if="loading" class="muted">正在听回响…</div>
            <div v-else-if="!comments.length" class="muted">还没有人说话，你可以是第一个。</div>
            <div v-for="c in comments" :key="c.id" class="comment-item" :class="{ agent: c.isAgent === 1 }">
              <img v-if="c.avatar" :src="normalizeAvatar(c.avatar)" class="comment-avatar" alt="头像" />
              <div v-else class="comment-avatar agent-avatar">诗</div>
              <div class="comment-main">
                <div class="comment-meta">
                  <span class="comment-name">{{ c.nickname || '诗诗' }}</span>
                  <span class="muted">{{ c.createdAt }}</span>
                </div>
                <p>{{ c.content }}</p>
              </div>
            </div>
          </div>
        </div>

        <footer class="comment-foot">
          <textarea
            v-model="draft"
            class="comment-input"
            placeholder="说点什么，或 @诗诗 让她回应你…"
            @keydown.ctrl.enter="send"
          ></textarea>
          <button class="gradient-btn" :disabled="sending" @click="send">
            {{ sending ? '发送中…' : '回应' }}
          </button>
        </footer>
      </aside>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch } from 'vue'
import { postApi } from '../api'
import { ui, closeComments, notify } from '../store/ui'
import { useUser } from '../store/user'
import { normalizeAvatar } from '../utils/avatar'

const { isLogin, openAuth } = useUser()

const post = ref(null)
const comments = ref([])
const draft = ref('')
const loading = ref(false)
const sending = ref(false)

watch(
  () => ui.comments,
  async (value) => {
    post.value = value
    comments.value = []
    draft.value = ''
    if (!value) return
    loading.value = true
    try {
      comments.value = await postApi.comments(value.id)
    } catch (e) {
      notify(e.message, 'error')
    } finally {
      loading.value = false
    }
  }
)

async function toggleLike() {
  if (!isLogin.value) {
    openAuth('login')
    return
  }
  try {
    const result = await postApi.like(post.value.id)
    post.value.liked = result.liked
    post.value.likeCount = result.likeCount
  } catch (e) {
    notify(e.message, 'error')
  }
}

async function send() {
  if (!isLogin.value) {
    openAuth('login')
    return
  }
  if (!draft.value.trim()) return
  sending.value = true
  try {
    comments.value = await postApi.addComment(post.value.id, draft.value.trim())
    post.value.commentCount = comments.value.length
    draft.value = ''
  } catch (e) {
    notify(e.message, 'error')
  } finally {
    sending.value = false
  }
}
</script>
