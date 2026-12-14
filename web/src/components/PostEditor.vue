<template>
  <transition name="fade">
    <div v-if="state.postVisible" class="modal-backdrop" @click.self="closePost">
      <div class="modal-content">
        <div class="modal-header">
          <div class="modal-title gradient-text">发布创作</div>
          <button class="close-modal" @click="closePost">&times;</button>
        </div>

        <div class="post-type-selector">
          <button class="post-type-btn" :class="{ active: form.type === 'poem' }" @click="form.type = 'poem'">
            三行情诗
          </button>
          <button class="post-type-btn" :class="{ active: form.type === 'story' }" @click="form.type = 'story'">
            短篇故事
          </button>
        </div>

        <form @submit.prevent="submit">
          <div v-if="form.type === 'story'" class="form-group">
            <label class="form-label">标题</label>
            <input v-model.trim="form.title" class="post-input" placeholder="给你的故事起个名字" />
          </div>
          <div v-if="form.type === 'story'" class="form-group">
            <label class="form-label">配图地址（可选）</label>
            <input v-model.trim="form.imageUrl" class="post-input" placeholder="https://example.com/image.jpg" />
          </div>
          <div class="form-group">
            <label class="form-label">正文</label>
            <textarea
              v-model="form.content"
              class="post-textarea"
              :placeholder="form.type === 'poem' ? '写下你的三行情诗，换行即分行…' : '写下你的故事…'"
            ></textarea>
            <div class="char-count muted">{{ form.content.length }} / 5000</div>
          </div>
          <div class="form-group">
            <label class="form-label">标签（可选，多个用逗号分隔）</label>
            <input v-model.trim="form.tag" class="post-input" placeholder="暗恋, 初夏, 告别" />
          </div>

          <label class="public-switch">
            <input v-model="form.isPublic" type="checkbox" />
            <span>公开到作品墙（所有人可见）</span>
          </label>

          <p v-if="error" class="auth-error">{{ error }}</p>

          <div class="form-actions">
            <button type="button" class="cancel-btn" @click="closePost">取消</button>
            <button type="submit" class="submit-post-btn gradient-btn" :disabled="loading">
              {{ loading ? '发布中…' : '发布' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { useUser } from '../store/user'
import { postApi } from '../api'
import { notify, bump } from '../store/ui'

const { state, closePost } = useUser()

const form = reactive({
  type: 'poem',
  title: '',
  content: '',
  imageUrl: '',
  tag: '',
  isPublic: true
})
const error = ref('')
const loading = ref(false)

watch(
  () => state.postVisible,
  (visible) => {
    if (visible) {
      form.type = state.postType || 'poem'
      form.title = ''
      form.content = ''
      form.imageUrl = ''
      form.tag = ''
      form.isPublic = true
      error.value = ''
    }
  }
)

async function submit() {
  error.value = ''
  if (!form.content.trim()) {
    error.value = '先写点什么再发布吧'
    return
  }
  loading.value = true
  try {
    await postApi.create({ ...form, content: form.content.trim() })
    notify(form.type === 'poem' ? '诗已贴到墙上' : '故事已经装订成册', 'success')
    closePost()
    bump()
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
