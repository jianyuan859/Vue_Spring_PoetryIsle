<template>
  <div id="page-healing" class="page active">
    <div class="page-title">
      <h1 class="romantic-title gradient-text">星空疗愈舱</h1>
      <p class="muted">有些故事即使没有结局，也值得被好好写下</p>
    </div>

    <div class="healing-grid">
      <div>
        <div class="card healing-space-card">
          <h2>🌞 疗愈空间</h2>
          <p class="muted">在这里，心事只是心事</p>
        </div>

        <div class="card mt-20">
          <h3>🌳 共鸣树洞</h3>
          <p class="muted">风会带走你的低语，也会带来回声</p>
          <textarea v-model="draft" rows="4" placeholder="写下你的心情..."></textarea>
          <div class="text-center mt-10">
            <button class="btn gradient-btn" :disabled="posting" @click="post">
              {{ posting ? '放进风里…' : '发布（匿名）' }}
            </button>
          </div>
        </div>

        <div class="card mt-20">
          <h3>🐚 最新倾诉</h3>
          <div>
            <div v-for="hole in holes" :key="hole.id" class="card tree-item">
              <p>{{ hole.content }}</p>
              <span class="muted">{{ relativeTime(hole.createdAt) }} · 来自一位路过的人</span>
            </div>
            <p v-if="!holes.length" class="muted">树洞还很安静。</p>
          </div>
        </div>
      </div>

      <div>
        <div class="card">
          <div class="poem-header">
            <h3>📚 诗词疗愈 · 热榜</h3>
            <div class="poem-count">共 {{ classics.length }} 首</div>
          </div>
          <div class="poem-scroll-container">
            <div v-for="poem in classics" :key="poem.id" class="poem-item">
              <h4>{{ poem.title }}</h4>
              <p class="muted">{{ poem.author }} · {{ poem.work }}</p>
              <pre>{{ poem.lines.join('\n') }}</pre>
            </div>
          </div>
        </div>

        <div class="card mt-20">
          <h3>🌐 在线诗语</h3>
          <div>
            <div v-for="post in online" :key="post.id" class="poem-item" @click="openComments(post)">
              <p>{{ post.content.split('\n').slice(0, 3).join('\n') }}</p>
              <span class="muted">by {{ post.authorNickname }} · ❤ {{ post.likeCount }}</span>
            </div>
          </div>
          <div class="text-center mt-10">
            <button class="btn gradient-btn small" @click="loadOnline">刷新诗词</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { treeHoleApi, postApi } from '../api'
import { notify, openComments } from '../store/ui'
import { relativeTime } from '../utils/format'

const draft = ref('')
const posting = ref(false)
const holes = ref([])
const online = ref([])

const classics = [
  {
    id: 'qiaoqiao',
    title: '两情若是久长时，又岂在朝朝暮暮',
    author: '秦观',
    work: '鹊桥仙',
    lines: ['纤云弄巧，飞星传恨，银汉迢迢暗度。', '金风玉露一相逢，便胜却人间无数。', '两情若是久长时，又岂在朝朝暮暮。']
  },
  {
    id: 'zhi-xiangshu',
    title: '致橡树',
    author: '舒婷',
    work: '致橡树',
    lines: ['我如果爱你——', '绝不像攀援的凌霄花，', '借你的高枝炫耀自己；', '我必须是你近旁的一株木棉，', '作为树的形象和你站在一起。']
  },
  {
    id: 'li-si',
    title: '曾经沧海难为水，除却巫山不是云',
    author: '元稹',
    work: '离思五首·其四',
    lines: ['曾经沧海难为水，', '除却巫山不是云。', '取次花丛懒回顾，', '半缘修道半缘君。']
  },
  {
    id: 'duan-zhang',
    title: '你站在桥上看风景',
    author: '卞之琳',
    work: '断章',
    lines: ['你站在桥上看风景，', '看风景的人在楼上看你。', '明月装饰了你的窗子，', '你装饰了别人的梦。']
  },
  {
    id: 'jian-jia',
    title: '蒹葭苍苍，白露为霜',
    author: '诗经',
    work: '蒹葭',
    lines: ['蒹葭苍苍，白露为霜。', '所谓伊人，在水一方。', '溯洄从之，道阻且长。']
  },
  {
    id: 'mulan',
    title: '人生若只如初见',
    author: '纳兰性德',
    work: '木兰花·拟古决绝词',
    lines: ['人生若只如初见，何事秋风悲画扇。', '等闲变却故人心，却道故人心易变。']
  },
  {
    id: 'shang-ye',
    title: '上邪！我欲与君相知',
    author: '汉乐府',
    work: '上邪',
    lines: ['上邪！我欲与君相知，长命无绝衰。', '山无陵，江水为竭，冬雷震震，夏雨雪，', '天地合，乃敢与君绝。']
  },
  {
    id: 'xingxing',
    title: '我是一条小河',
    author: '冯至',
    work: '我是一条小河',
    lines: ['我是一条小河，', '我无心由你的身边绕过——', '你无心把你彩霞般的影儿', '投入了我软软的柔波。']
  },
  {
    id: 'yu-meiren',
    title: '虞美人 · 春花秋月何时了',
    author: '李煜',
    work: '虞美人',
    lines: ['春花秋月何时了，往事知多少。', '小楼昨夜又东风，故国不堪回首月明中。']
  },
  {
    id: 'shanpo',
    title: '山有木兮木有枝',
    author: '佚名',
    work: '越人歌',
    lines: ['山有木兮木有枝，', '心悦君兮君不知。']
  }
]

async function loadHoles() {
  try {
    holes.value = await treeHoleApi.list(20)
  } catch (e) {
    notify(e.message, 'error')
  }
}

async function loadOnline() {
  try {
    const page = await postApi.list({ sort: 'latest', page: 1, size: 6 })
    online.value = page.list
  } catch (e) {
    notify(e.message, 'error')
  }
}

async function post() {
  if (!draft.value.trim()) {
    notify('写点什么再交给风吧', 'warning')
    return
  }
  posting.value = true
  try {
    await treeHoleApi.add(draft.value.trim())
    draft.value = ''
    await loadHoles()
    notify('风把它带走了，也带回了回声', 'success')
  } catch (e) {
    notify(e.message, 'error')
  } finally {
    posting.value = false
  }
}

onMounted(() => {
  loadHoles()
  loadOnline()
})
</script>
