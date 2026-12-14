// 默认头像工具
// 说明：原站点默认头像是一张外链图片，部分网络环境下（防盗链/外网限制）无法加载，
// 这里把它下载成本地静态资源 public/avatar-default.png，保证界面一定显示得出；
// 数据库里历史数据存的仍是旧外链，统一在展示时回落到本地默认头像。

export const LEGACY_DEFAULT_AVATAR =
  'https://c-ssl.dtstatic.com/uploads/blog/202405/18/pGSpzdnQcBN6jNm.thumb.400_0.jpeg'

export const DEFAULT_AVATAR = '/avatar-default.png'

export function normalizeAvatar(url) {
  if (!url) return DEFAULT_AVATAR
  if (url === LEGACY_DEFAULT_AVATAR) return DEFAULT_AVATAR
  return url
}
