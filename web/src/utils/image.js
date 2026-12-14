// 头像本地文件处理：读取 → 居中裁剪 → 缩放 → 输出 DataURL
// 说明：后端 avatar 字段存的是字符串，这里统一压成 160×160 的 JPEG，避免体积过大
export function fileToAvatar(file, size = 160, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('没有选择文件'))
      return
    }
    if (!file.type.startsWith('image/')) {
      reject(new Error('请选择图片文件'))
      return
    }
    if (file.size > 8 * 1024 * 1024) {
      reject(new Error('图片太大了，请选择 8MB 以内的图片'))
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('图片读取失败'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('图片解析失败'))
      img.onload = () => {
        const side = Math.min(img.width, img.height)
        const sx = (img.width - side) / 2
        const sy = (img.height - side) / 2

        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
