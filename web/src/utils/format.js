export function parseTime(value) {
  if (!value) return null
  // 后端返回 "yyyy-MM-dd HH:mm:ss"，iOS 需要把横杠换成斜杠
  return new Date(String(value).replace(/-/g, '/'))
}

export function relativeTime(value) {
  const date = parseTime(value)
  if (!date || Number.isNaN(date.getTime())) return ''
  const diff = (Date.now() - date.getTime()) / 1000
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`
  if (diff < 86400 * 30) return `${Math.floor(diff / 86400)} 天前`
  return `${date.getFullYear()}.${date.getMonth() + 1}.${date.getDate()}`
}

export function splitLines(content) {
  return (content || '').split('\n')
}

export function excerpt(content, length = 110) {
  const flat = (content || '').replace(/\n+/g, ' ').trim()
  return flat.length > length ? flat.slice(0, length) + '…' : flat
}

export function todayString() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}
