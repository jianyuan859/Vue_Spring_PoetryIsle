<template>
  <div id="page-handbook" class="page active">
    <div class="page-title">
      <h1 class="romantic-title gradient-text">爱的编年史</h1>
      <p class="muted">爱分很多种，爱爱人是爱，爱亲人也是爱，爱自己，也是爱</p>
    </div>

    <div class="card welcome-card">
      <h1 class="site-title">
        <span class="intro-emoji">⏳</span>
        <span class="intro-text">爱的回归线</span>
      </h1>
      <p class="mt-10">爱无需被定义——爱本身就是最完整的语法</p>
    </div>

    <div class="calendar-note-container">
      <div class="calendar-wrapper card">
        <div class="calendar-header">
          <button class="calendar-nav-btn" @click="shiftYear(-1)">«</button>
          <button class="calendar-nav-btn" @click="shiftMonth(-1)">‹</button>
          <div class="ym-display">
            <span>{{ year }}</span>
            <span>{{ String(month).padStart(2, '0') }}</span>
          </div>
          <button class="calendar-nav-btn" @click="shiftMonth(1)">›</button>
          <button class="calendar-nav-btn" @click="shiftYear(1)">»</button>
        </div>

        <div class="calendar-grid">
          <div v-for="name in weekNames" :key="name" class="calendar-day-name">{{ name }}</div>
        </div>

        <div class="calendar-grid" id="handbook-calendar">
          <div
            v-for="cell in cells"
            :key="cell.key"
            class="calendar-day"
            :class="{
              'other-month': cell.other,
              'has-note': cell.hasNote,
              active: cell.dateStr === selectedDate,
              today: cell.isToday
            }"
            @click="!cell.other && selectDay(cell.dateStr)"
          >
            {{ cell.day }}
          </div>
        </div>

        <div class="calendar-stats">
          <p class="stats-poem">"山有木兮木有枝，心悦君兮君不知"</p>
        </div>
      </div>

      <div class="note-wrapper card">
        <div class="note-header">
          <div class="note-date">{{ displayDate }}</div>
          <div class="note-color-options">
            <div
              v-for="dot in colors"
              :key="dot.cls"
              class="note-color"
              :class="[dot.cls, { active: selectedColor === dot.value }]"
              @click="selectedColor = dot.value"
            ></div>
          </div>
        </div>

        <div class="note-content" :style="{ background: notePaperBackground }">
          <textarea
            v-model="noteText"
            class="note-textarea"
            placeholder="写下今天想留下的一句话…"
          ></textarea>
        </div>

        <div class="note-actions">
          <span v-if="!isLogin" class="muted">登录后才能保存你的手账</span>
          <button class="save-note-btn gradient-btn" @click="saveNote">保存便签</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { noteApi } from '../api'
import { useUser } from '../store/user'
import { notify } from '../store/ui'
import { todayString } from '../utils/format'

const { isLogin, openAuth } = useUser()

const weekNames = ['日', '一', '二', '三', '四', '五', '六']
const colors = [
  { cls: 'dot-red', value: 'rgba(249, 186, 186, 0.6)' },
  { cls: 'dot-orange', value: 'rgba(249, 213, 186, 0.6)' },
  { cls: 'dot-yellow', value: 'rgba(249, 249, 186, 0.6)' },
  { cls: 'dot-green', value: 'rgba(213, 249, 186, 0.6)' },
  { cls: 'dot-cyan', value: 'rgba(186, 249, 249, 0.6)' },
  { cls: 'dot-blue', value: 'rgba(186, 213, 249, 0.6)' },
  { cls: 'dot-purple', value: 'rgba(249, 215, 234, 0.6)' }
]

const now = new Date()
const year = ref(now.getFullYear())
const month = ref(now.getMonth() + 1)
const selectedDate = ref(todayString())
const noteText = ref('')
const selectedColor = ref(colors[6].value)
const notes = ref({})

const notePaperBackground = computed(() => selectedColor.value)

const displayDate = computed(() => {
  const d = new Date(selectedDate.value.replace(/-/g, '/'))
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} 周${weekNames[d.getDay()]}`
})

const cells = computed(() => {
  const firstDay = new Date(year.value, month.value - 1, 1).getDay()
  const daysInMonth = new Date(year.value, month.value, 0).getDate()
  const prevDays = new Date(year.value, month.value - 1, 0).getDate()
  const list = []

  for (let i = firstDay - 1; i >= 0; i--) {
    list.push({ key: 'p' + i, day: prevDays - i, other: true })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = buildDate(year.value, month.value, d)
    list.push({
      key: 'c' + d,
      day: d,
      other: false,
      dateStr,
      hasNote: !!notes.value[dateStr],
      isToday: dateStr === todayString()
    })
  }
  const rest = 42 - list.length
  for (let d = 1; d <= rest; d++) {
    list.push({ key: 'n' + d, day: d, other: true })
  }
  return list
})

function buildDate(y, m, d) {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function shiftMonth(delta) {
  let m = month.value + delta
  let y = year.value
  if (m < 1) {
    m = 12
    y -= 1
  } else if (m > 12) {
    m = 1
    y += 1
  }
  year.value = y
  month.value = m
  loadNotes()
}

function shiftYear(delta) {
  year.value += delta
  loadNotes()
}

async function loadNotes() {
  if (!isLogin.value) {
    notes.value = {}
    noteText.value = ''
    return
  }
  try {
    const list = await noteApi.month(year.value, month.value)
    const map = {}
    list.forEach((n) => {
      map[n.noteDate] = n
    })
    notes.value = map
    applySelectedNote()
  } catch (e) {
    notify(e.message, 'error')
  }
}

function selectDay(dateStr) {
  selectedDate.value = dateStr
  applySelectedNote()
}

function applySelectedNote() {
  const note = notes.value[selectedDate.value]
  noteText.value = note ? note.content : ''
  selectedColor.value = note && note.color ? note.color : colors[6].value
}

async function saveNote() {
  if (!isLogin.value) {
    openAuth('login')
    return
  }
  try {
    const result = await noteApi.save(selectedDate.value, {
      content: noteText.value,
      color: selectedColor.value
    })
    if (result) {
      notes.value[selectedDate.value] = result
      notify('便签已经夹进这一页', 'success')
    } else {
      delete notes.value[selectedDate.value]
      notify('这一页的便签已取下', 'info')
    }
  } catch (e) {
    notify(e.message, 'error')
  }
}

watch(isLogin, loadNotes)

onMounted(loadNotes)
</script>
