import { reactive } from 'vue'

/**
 * 轻量 UI 状态：Toast 提示、评论抽屉、数据刷新信号
 */
export const ui = reactive({
  toasts: [],
  comments: null,
  refreshKey: 0
})

let seq = 0

export function notify(message, type = 'info') {
  const id = ++seq
  ui.toasts.push({ id, message, type })
  setTimeout(() => {
    const index = ui.toasts.findIndex((t) => t.id === id)
    if (index > -1) ui.toasts.splice(index, 1)
  }, 3200)
}

export function openComments(post) {
  ui.comments = post
}

export function closeComments() {
  ui.comments = null
}

export function bump() {
  ui.refreshKey += 1
}
