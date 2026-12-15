'use client'

import { useEffect, useRef } from 'react'
import { useMotion } from '@/lib/motion'
import { CatFigure } from './CatFigure'
import { useCatMachine } from './useCat'

/**
 * Ask AI のパネルの上端に座る猫。
 * 回答の生成中はしっぽを速く振り（処理中）、終わると小さく跳ねる。
 * 1分間静かだと居眠りし、新しい質問で起きる。
 */
export function AskCat({ busy, open }: { busy: boolean; open: boolean }) {
  const motion = useMotion()
  const { state, from, send } = useCatMachine('sit')
  const wasBusy = useRef(false)

  useEffect(() => {
    if (busy && !wasBusy.current && state === 'sleep') send({ type: 'WAKE' })
    if (!busy && wasBusy.current && motion) send({ type: 'JUMP' })
    wasBusy.current = busy
  }, [busy, motion, state, send])

  useEffect(() => {
    if (state === 'idle') {
      const t = window.setTimeout(() => send({ type: 'REST' }), 300)
      return () => window.clearTimeout(t)
    }
    if (state === 'sit' && !busy && open) {
      const t = window.setTimeout(() => send({ type: 'DOZE' }), 60_000)
      return () => window.clearTimeout(t)
    }
  }, [state, busy, open, send])

  return (
    <CatFigure
      state={motion === false ? 'sit' : state}
      from={from}
      facing="left"
      busy={busy}
      paused={!open}
      className="block w-full"
    />
  )
}
