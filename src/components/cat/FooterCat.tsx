'use client'

import { useEffect, useRef } from 'react'
import { useMotion } from '@/lib/motion'
import { CatFigure } from './CatFigure'
import type { SitReaction } from '@/cat/machine'
import { useCatMachine, useOnScreen, useReactionPicker } from './useCat'

/**
 * ページの末尾で、フッターの横に丸まって眠る猫。
 * クリックか Enter で起きる: 伸び → 立つ → 座る → しばらくするとまた居眠りする。
 * 座っているときにクリックすると、振り返る、毛づくろいをする、首をかしげる、しっぽを振る。
 */
export function FooterCat({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const motion = useMotion()
  const { state, from, send } = useCatMachine('sleep')
  const visible = useOnScreen(ref)

  useEffect(() => {
    if (state === 'idle') {
      const t = window.setTimeout(() => send({ type: 'REST' }), 900)
      return () => window.clearTimeout(t)
    }
    if (state === 'sit') {
      const t = window.setTimeout(() => send({ type: 'DOZE' }), 9_000)
      return () => window.clearTimeout(t)
    }
  }, [state, send])

  const pick = useReactionPicker<SitReaction | 'look'>()

  function onActivate() {
    if (state === 'sleep') send({ type: 'WAKE' })
    else if (state === 'sit') {
      const r = pick(['look', 'groom', 'tilt', 'flick'])
      send(r === 'look' ? { type: 'LOOK' } : { type: 'FIDGET', pose: r })
    }
  }

  const figure = (
    <CatFigure
      state={motion ? state : 'sleep'}
      from={from}
      facing="left"
      paused={!visible}
      className="block w-full"
    />
  )

  return (
    <div ref={ref} className="w-[92px] shrink-0">
      {/* 停止中は起こせないため、操作できる要素にしない。 */}
      {!motion ? (
        figure
      ) : (
        <button
          type="button"
          onClick={onActivate}
          aria-label={label}
          title={label}
          className="block w-full cursor-pointer rounded-sm"
        >
          {figure}
        </button>
      )}
    </div>
  )
}
