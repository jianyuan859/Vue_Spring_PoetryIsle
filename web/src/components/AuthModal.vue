<template>
  <transition name="fade">
    <div v-if="state.authVisible" class="modal-backdrop" @click.self="closeAuth">
      <div class="modal-content auth-modal">
        <div class="modal-header">
          <div class="modal-title gradient-text">
            {{ state.authMode === 'login' ? '回到诗行' : '成为诗行的一部分' }}
          </div>
          <button class="close-modal" @click="closeAuth">&times;</button>
        </div>

        <div class="post-type-selector">
          <button class="post-type-btn" :class="{ active: state.authMode === 'login' }" @click="switchMode('login')">
            登录
          </button>
          <button class="post-type-btn" :class="{ active: state.authMode === 'register' }" @click="switchMode('register')">
            注册
          </button>
        </div>

        <form @submit.prevent="submit">
          <div class="form-group">
            <label class="form-label">用户名</label>
            <input v-model.trim="form.username" class="post-input" placeholder="3-20 位，字母 / 数字 / 中文" />
          </div>
          <div v-if="state.authMode === 'register'" class="form-group">
            <label class="form-label">昵称</label>
            <input v-model.trim="form.nickname" class="post-input" placeholder="别人会看到的名字" />
          </div>
          <div class="form-group">
            <label class="form-label">密码</label>
            <input v-model.trim="form.password" type="password" class="post-input" placeholder="至少 6 位" />
          </div>

          <div class="form-group">
            <label class="form-label">头像（可选，不选则用默认头像）</label>
            <div class="auth-avatar-row">
              <img class="auth-avatar-preview" :src="avatarPreview || DEFAULT_AVATAR" alt="头像预览" />
              <label class="btn secondary small avatar-pick-btn">
                选择本地图片
                <input type="file" accept="image/*" hidden @change="onPickAvatar" />
              </label>
              <button v-if="avatarPreview" type="button" class="cancel-btn small" @click="avatarPreview = ''">用默认</button>
            </div>
          </div>

          <p v-if="error" class="auth-error">{{ error }}</p>

          <div class="form-actions">
            <button type="button" class="cancel-btn" @click="closeAuth">先逛逛</button>
            <button type="submit" class="submit-post-btn gradient-btn" :disabled="loading">
              {{ loading ? '请稍候…' : state.authMode === 'login' ? '登录' : '注册并进入' }}
            </button>
          </div>
        </form>

        <p class="auth-tip muted">演示账号：hualluo / 123456　（登录后可发布、点赞、评论）</p>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useUser } from '../store/user'
import { notify, bump } from '../store/ui'
import { fileToAvatar } from '../utils/image'
import { DEFAULT_AVATAR } from '../utils/avatar'

const { state, login, register, closeAuth, updateProfile } = useUser()

const form = reactive({ username: '', nickname: '', password: '' })
const error = ref('')
const loading = ref(false)
const avatarPreview = ref('')

async function onPickAvatar(event) {
  const file = event.target.files && event.target.files[0]
  event.target.value = ''
  if (!file) return
  try {
    avatarPreview.value = await fileToAvatar(file)
  } catch (e) {
    error.value = e.message
  }
}

function switchMode(mode) {
  state.authMode = mode
  error.value = ''
}

async function submit() {
  error.value = ''
  if (!form.username || !form.password) {
    error.value = '用户名和密码都要填哦'
    return
  }
  loading.value = true
  try {
    if (state.authMode === 'login') {
      await login({ username: form.username, password: form.password })
      notify('欢迎回来，诗诗一直在等你', 'success')
    } else {
      await register({ username: form.username, password: form.password, nickname: form.nickname })
      notify('账号已创建，从今天起你也有自己的诗行了', 'success')
    }
    if (avatarPreview.value) {
      await updateProfile({
        nickname: state.user?.nickname,
        bio: state.user?.bio || '',
        avatar: avatarPreview.value
      })
    }
    closeAuth()
    bump()
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
