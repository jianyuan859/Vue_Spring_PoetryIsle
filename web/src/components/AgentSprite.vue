<template>
  <div class="agent-dock">
    <transition name="fade">
      <div v-if="bubble" class="agent-bubble">{{ bubble }}</div>
    </transition>

    <div
      class="agent-figure"
      :class="['mood-' + mood, 'pose-' + pose, 'outfit-' + outfit]"
      title="单击打招呼 · 双击和我说话"
      @click="poke"
      @dblclick="openChat"
    >
      <canvas ref="fxEl" class="agent-fx" width="240" height="240"></canvas>
      <span class="agent-aura"></span>
      <span class="agent-shadow"></span>

      <!-- 头发：后发、双丸子、发尾 -->
      <span class="hair-cap"></span>
      <span class="hair-bun bun-l"></span>
      <span class="hair-bun bun-r"></span>
      <span class="hair-tail tail-l"></span>
      <span class="hair-tail tail-r"></span>

      <span class="agent-head">
        <span class="bangs"></span>
        <span class="side-lock lock-l"></span>
        <span class="side-lock lock-r"></span>
        <span class="agent-face">
          <i class="brow brow-l"></i>
          <i class="brow brow-r"></i>
          <i class="eye eye-l"><b class="eye-light"></b></i>
          <i class="eye eye-r"><b class="eye-light"></b></i>
          <i class="sparkle sparkle-l">✦</i>
          <i class="sparkle sparkle-r">✦</i>
          <i class="blush blush-l"></i>
          <i class="blush blush-r"></i>
          <i class="mouth"></i>
        </span>
        <span class="agent-clip">✦</span>
      </span>

      <span class="agent-neck"></span>
      <span class="dress-collar"></span>
      <span class="agent-dress"></span>
      <span class="dress-skirt"></span>
      <span class="agent-arm arm-l"></span>
      <span class="agent-arm arm-r"></span>
      <span class="legs">
        <i class="leg leg-l"></i>
        <i class="leg leg-r"></i>
        <i class="shoe shoe-l"></i>
        <i class="shoe shoe-r"></i>
      </span>

      <!-- 读书动作的书本 -->
      <span class="agent-book"><i></i><i></i></span>
      <!-- 睡着时的 zzz -->
      <span class="agent-zzz"><i>z</i><i>z</i><i>Z</i></span>
    </div>

    <div class="agent-tag">
      <span class="agent-name">{{ agent?.nickname || '诗诗' }}</span>
      <span class="agent-mood">{{ agent?.moodLabel || '等待' }}</span>
    </div>

    <button class="agent-dresser" title="给诗诗换装" @click.stop="wardrobeOpen = !wardrobeOpen">
      衣
    </button>

    <transition name="fade">
      <div v-if="wardrobeOpen" class="wardrobe" @click.stop>
        <div class="wardrobe-head">
          <span>诗诗的衣柜</span>
          <button class="close-modal small" @click="wardrobeOpen = false">&times;</button>
        </div>
        <div class="wardrobe-grid">
          <button
            v-for="o in outfits"
            :key="o.code"
            class="wardrobe-item"
            :class="['swatch-' + o.code, { active: o.code === outfit }]"
            @click="changeOutfit(o.code)"
          >
            <span class="swatch"></span>
            <span class="wardrobe-name">{{ o.name }}</span>
          </button>
        </div>
      </div>
    </transition>
  </div>

  <teleport to="body">
    <transition name="fade">
      <div v-if="chatOpen" class="agent-chat-backdrop" @click.self="chatOpen = false">
        <div class="agent-chat">
          <header class="agent-chat-head">
            <div class="agent-chat-avatar" :class="['outfit-' + outfit, 'mood-' + mood]">
              <span class="mini-face">
                <i class="eye eye-l"></i><i class="eye eye-r"></i>
              </span>
            </div>
            <div>
              <div class="agent-chat-title">{{ agent?.nickname || '诗诗' }}</div>
              <div class="agent-chat-sub">
                {{ agent?.moodLabel }} · {{ agent?.todayText }}
                <span v-if="!agent?.aiEnabled" class="offline-badge">离线模式</span>
              </div>
            </div>
            <button class="close-modal" @click="chatOpen = false">&times;</button>
          </header>

          <div ref="listEl" class="agent-chat-body">
            <div class="chat-bubble agent">
              {{ agent?.moodText || '我在呢，你慢慢说。' }}
            </div>
            <div v-for="(m, i) in messages" :key="i" class="chat-bubble" :class="m.role">
              {{ m.content }}
              <div v-if="m.hits && m.hits.length" class="chat-hits">
                <div v-for="hit in m.hits" :key="hit.id" class="chat-hit" @click="openHit(hit)">
                  <strong>{{ hit.title || '无题' }}</strong>
                  <span class="muted"> · {{ hit.authorNickname }}</span>
                  <div class="muted">{{ hit.snippet }}</div>
                </div>
              </div>
            </div>
            <div v-if="typing" class="chat-bubble agent typing">诗诗正在把话写成诗…</div>
          </div>

          <div class="agent-outfits">
            <button
              v-for="o in outfits"
              :key="o.code"
              class="outfit-btn"
              :class="{ active: o.code === outfit }"
              @click="changeOutfit(o.code)"
            >
              {{ o.name }}
            </button>
          </div>

          <footer class="agent-chat-foot">
            <input
              v-model="draft"
              class="comment-input"
              placeholder="跟诗诗说说话，或让她帮你找一首诗…"
              @keydown.enter="send"
            />
            <button class="gradient-btn" :disabled="sending" @click="send">发送</button>
          </footer>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useUser } from '../store/user'
import { agentApi, postApi } from '../api'
import { notify, openComments } from '../store/ui'

const { state, isLogin, openAuth, refreshAgent } = useUser()

const chatOpen = ref(false)
const wardrobeOpen = ref(false)
const bubble = ref('')
const messages = ref([])
const draft = ref('')
const typing = ref(false)
const sending = ref(false)
const listEl = ref(null)
const fxEl = ref(null)

const pose = ref('idle')
let poseTimer = null
let poseReset = null
let bubbleTimer = null
let heartbeatTimer = null
let rafId = null

const agent = computed(() => state.agent)
const mood = computed(() => agent.value?.mood || 'waiting')
const outfit = computed(() => agent.value?.outfit || 'default')
const outfits = computed(() => agent.value?.outfits || FALLBACK_OUTFITS)

const FALLBACK_OUTFITS = [
  { code: 'default', name: '星蓝裙' },
  { code: 'sakura', name: '樱色披风' },
  { code: 'moon', name: '月光礼裙' },
  { code: 'night', name: '夜行小斗篷' },
  { code: 'sunset', name: '晚霞纱裙' },
  { code: 'forest', name: '苔绿小袄' }
]

const MOOD_TONE = {
  waiting: { hue: '154,160,181', speed: 0.8 },
  quiet: { hue: '122,156,255', speed: 0.9 },
  calm: { hue: '168,155,255', speed: 1 },
  happy: { hue: '255,158,203', speed: 1.25 },
  excited: { hue: '255,209,102', speed: 1.6 }
}

const MOOD_BUBBLE = {
  waiting: '我还不认识你，先在这里等一会儿。',
  quiet: '你刚来，我先安静地陪着你。',
  calm: '今天的风很轻，我就在这里。',
  happy: '你陪了我这么久，裙角都在发光啦。',
  excited: '星星都为我们亮着，今天真好。'
}

/* ---------------- 动作循环 ---------------- */
const POSES = ['wave', 'read', 'spin', 'happy']

function playPose(name, duration = 3600) {
  pose.value = name
  clearTimeout(poseReset)
  poseReset = setTimeout(() => {
    pose.value = mood.value === 'excited' ? 'happy' : 'idle'
  }, duration)
}

function schedulePose() {
  clearTimeout(poseTimer)
  const delay = 9000 + Math.random() * 9000
  poseTimer = setTimeout(() => {
    if (!chatOpen.value && document.visibilityState === 'visible') {
      const next =
        mood.value === 'quiet' && Math.random() < 0.45
          ? 'sleep'
          : POSES[Math.floor(Math.random() * POSES.length)]
      playPose(next, 3200)
    }
    schedulePose()
  }, delay)
}

function poke() {
  playPose('wave', 2200)
  bubble.value = agent.value?.moodText || MOOD_BUBBLE[mood.value] || '我在呢。'
  clearTimeout(bubbleTimer)
  bubbleTimer = setTimeout(() => (bubble.value = ''), 3200)
}

function openChat() {
  if (!isLogin.value) {
    notify('先登录，诗诗才记得住你说过的话', 'warning')
    openAuth('login')
    return
  }
  bubble.value = ''
  chatOpen.value = true
  playPose('happy', 2600)
  nextTick(scrollToBottom)
}

/* ---------------- 对话 ---------------- */
async function send() {
  if (!draft.value.trim() || sending.value) return
  const text = draft.value.trim()
  messages.value.push({ role: 'user', content: text })
  draft.value = ''
  sending.value = true
  typing.value = true
  await nextTick(scrollToBottom)
  try {
    const reply = await agentApi.chat(text)
    messages.value.push({ role: 'agent', content: reply.reply, hits: reply.hits })
    if (agent.value) {
      agent.value.mood = reply.mood
      agent.value.moodLabel = reply.moodLabel
    }
    playPose('happy', 2000)
  } catch (e) {
    if (e.code === 401) {
      openAuth('login')
    } else {
      notify(e.message, 'error')
    }
  } finally {
    typing.value = false
    sending.value = false
    await nextTick(scrollToBottom)
  }
}

async function changeOutfit(code) {
  if (code === outfit.value) {
    wardrobeOpen.value = false
    return
  }
  try {
    state.agent = await agentApi.outfit(code)
    wardrobeOpen.value = false
    playPose('spin', 1400)
    notify('诗诗换好衣服啦', 'success')
  } catch (e) {
    notify(e.message, 'error')
  }
}

async function openHit(hit) {
  try {
    const post = await postApi.detail(hit.id)
    openComments(post)
    chatOpen.value = false
  } catch (e) {
    notify(e.message, 'error')
  }
}

function scrollToBottom() {
  if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight
}

/* ---------------- 心跳 ---------------- */
async function beat() {
  if (!isLogin.value) return
  try {
    state.agent = await agentApi.heartbeat(60)
  } catch (e) {
    /* 心跳失败不打扰用户 */
  }
}

/* ---------------- Canvas 星尘 ---------------- */
function startSparkles() {
  const canvas = fxEl.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const W = canvas.width
  const H = canvas.height
  const dpr = window.devicePixelRatio || 1
  canvas.width = W * dpr
  canvas.height = H * dpr
  canvas.style.width = W + 'px'
  canvas.style.height = H + 'px'
  ctx.scale(dpr, dpr)

  const particles = Array.from({ length: 22 }, () => ({
    x: 30 + Math.random() * (W - 60),
    y: 40 + Math.random() * (H - 70),
    r: 0.5 + Math.random() * 1.6,
    vy: -(0.08 + Math.random() * 0.22),
    drift: (Math.random() - 0.5) * 0.12,
    phase: Math.random() * Math.PI * 2,
    twinkle: 0.35 + Math.random() * 0.65
  }))

  let t = 0
  function frame() {
    const tone = MOOD_TONE[mood.value] || MOOD_TONE.waiting
    const speed = tone.speed
    t += 0.016
    ctx.clearRect(0, 0, W, H)
    for (const p of particles) {
      p.y += p.vy * speed
      p.x += p.drift * speed
      if (p.y < 26) {
        p.y = H - 30
        p.x = 30 + Math.random() * (W - 60)
      }
      const alpha = (0.35 + 0.5 * Math.abs(Math.sin(t * 1.4 + p.phase))) * p.twinkle
      ctx.beginPath()
      ctx.fillStyle = `rgba(${tone.hue},${alpha})`
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }
    rafId = requestAnimationFrame(frame)
  }
  rafId = requestAnimationFrame(frame)
}

watch(isLogin, () => refreshAgent())

onMounted(() => {
  refreshAgent()
  startSparkles()
  schedulePose()
  heartbeatTimer = setInterval(beat, 60000)
})

onUnmounted(() => {
  clearInterval(heartbeatTimer)
  clearTimeout(bubbleTimer)
  clearTimeout(poseTimer)
  clearTimeout(poseReset)
  cancelAnimationFrame(rafId)
})
</script>
