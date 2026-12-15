'use client'

import { useSyncExternalStore } from 'react'
import { ASK_STATE_EVENT, type AskStateDetail } from '@/lib/ask'

const CLOSED: AskStateDetail = { open: false, busy: false }
let current = CLOSED

// 後から表示された部品も現在の状態を読めるよう、読み込み時点から通知を記録する。
if (typeof window !== 'undefined') {
  window.addEventListener(ASK_STATE_EVENT, (event) => {
    current = (event as CustomEvent<AskStateDetail>).detail
  })
}

function subscribe(onChange: () => void) {
  window.addEventListener(ASK_STATE_EVENT, onChange)
  return () => window.removeEventListener(ASK_STATE_EVENT, onChange)
}

/** Ask AI パネルの開閉と生成中かどうか。 */
export function useAskState(): AskStateDetail {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => CLOSED,
  )
}
