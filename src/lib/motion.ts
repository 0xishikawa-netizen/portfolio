'use client'

import { useSyncExternalStore } from 'react'
import { MOTION_STORAGE_KEY } from './theme'

/**
 * サイト全体の「動き」の設定。`html.motion-off` は描画前に、保存した選択から、
 * 保存がなければ prefers-reduced-motion から設定する。各コンポーネントはここを購読する。
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  // 利用者が指定していない間は、OS の「動きを減らす」設定の変更にも追従する。
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const followSystem = () => {
    try {
      if (localStorage.getItem(MOTION_STORAGE_KEY)) return
    } catch {
      /* 保存できない環境では OS の設定に従う */
    }
    document.documentElement.classList.toggle('motion-off', reduced.matches)
  }
  reduced.addEventListener('change', followSystem)
  return () => {
    observer.disconnect()
    reduced.removeEventListener('change', followSystem)
  }
}

const getMotionOn = () => !document.documentElement.classList.contains('motion-off')

/** クライアントでは true / false、SSR 中は null。 */
export function useMotion(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, getMotionOn, () => null)
}

export function setMotion(on: boolean) {
  document.documentElement.classList.toggle('motion-off', !on)
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, on ? 'on' : 'off')
  } catch {
    /* 保存領域が使えない場合は、このページの表示中だけ適用する */
  }
}
