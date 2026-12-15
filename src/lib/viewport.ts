import type { Viewport } from 'next'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // 初期表示はライト固定のため、OS の設定では切り替えない。
  themeColor: '#f7f8fa',
}
