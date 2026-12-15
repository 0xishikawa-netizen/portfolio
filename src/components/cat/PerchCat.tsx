'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useMotion } from '@/lib/motion'
import { CatFigure } from './CatFigure'
import { useAskState } from './useAskState'
import { useCatMachine, useCatMover } from './useCat'

const CAT_W = 64
/** 小さい猫は歩幅が短いので、足が滑らないようにゆっくり歩く。 */
const PERCH_WALK_PX_S = 38
const MAX_VISITS = 3
const COOLDOWN_MS = 25_000
const CHANCE = 0.55
// ページを移っても数え直さないよう、回数と時刻はモジュールで保持する。
let visitCount = 0
let lastVisitAt = 0

/**
 * 区切り線の上に現れる猫。各セクションの区切り線の右端には、空の止まり場
 * （`[data-cat-perch]`。Section を参照）がある。止まり場が画面の中央までスクロールされると、
 * 猫がときどき線に沿って歩いてきて、少し座って去る。
 *
 * 控えめにする設計: 細かい操作のできる PC だけ、1回のページ読み込みで3回まで、
 * 25秒以上の間隔を空け、最初のスクロール前には現れず、
 * Ask AI を開いている間と動きを止める設定では現れない。装飾だけで（aria-hidden、
 * ポインター操作を受けない）、区切り線の上の余白を歩くため文字に重ならない。
 */
export function PerchCat() {
  const motion = useMotion()
  const ask = useAskState()
  const [perch, setPerch] = useState<HTMLElement | null>(null)
  useEffect(() => {
    if (!motion || ask.open) return
    if (!window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return
    const perches = document.querySelectorAll<HTMLElement>('[data-cat-perch]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (!entry.isIntersecting || window.scrollY === 0) continue
          const now = Date.now()
          if (visitCount >= MAX_VISITS || now - lastVisitAt < COOLDOWN_MS) continue
          io.unobserve(el)
          if (Math.random() > CHANCE) continue
          visitCount += 1
          lastVisitAt = now
          setPerch(el)
        }
      },
      { rootMargin: '-35% 0px -35% 0px' },
    )
    perches.forEach((p) => io.observe(p))
    return () => io.disconnect()
  }, [motion, ask.open])

  // チャットが開くか動きが止められたら、すぐに去る。
  return perch && motion && !ask.open
    ? createPortal(<Visit onDone={() => setPerch(null)} />, perch)
    : null
}

function Visit({ onDone }: { onDone: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const { state, from, send } = useCatMachine('idle')
  const { moveTo, place, facing } = useCatMover(wrap, send, 0)
  const phase = useRef<'in' | 'stay' | 'out'>('in')
  const [shown, setShown] = useState(false)

  // 止まり場の右端から入り、左端の近くで止まる。
  useEffect(() => {
    place(110)
    const r = requestAnimationFrame(() => {
      setShown(true)
      moveTo(4, 'walk', PERCH_WALK_PX_S)
    })
    return () => cancelAnimationFrame(r)
  }, [place, moveTo])

  useEffect(() => {
    if (state !== 'idle') return
    if (from === 'walk' && phase.current === 'in') {
      phase.current = 'stay'
      send({ type: 'LOOK' })
      return
    }
    if (from === 'walk' && phase.current === 'out') {
      onDone()
      return
    }
    if (from === 'look') send({ type: 'REST' })
  }, [state, from, send, onDone])

  useEffect(() => {
    if (state !== 'sit') return
    const t = window.setTimeout(() => {
      phase.current = 'out'
      setShown(false)
      moveTo(130, 'walk', PERCH_WALK_PX_S)
    }, 6_500)
    return () => window.clearTimeout(t)
  }, [state, moveTo])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 h-[44px] w-[180px] overflow-visible"
    >
      <div ref={wrap} className="absolute bottom-0 left-0" style={{ width: CAT_W }}>
        <div className="transition-opacity duration-700" style={{ opacity: shown ? 1 : 0 }}>
          <CatFigure state={state} from={from} facing={facing} className="block w-full" />
        </div>
      </div>
    </div>
  )
}
