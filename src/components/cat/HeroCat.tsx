'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ASK_OPEN_EVENT } from '@/lib/ask'
import type { SitReaction } from '@/cat/machine'
import { useMotion } from '@/lib/motion'
import { CatFigure } from './CatFigure'
import { useCatMachine, useCatMover, useInactivity, useOnScreen, useReactionPicker } from './useCat'

/** 描画の最大幅（sm 以上）。これより狭い画面では 84px で描く。 */
const CAT_W = 112
const INTRO_KEY = 'ti-cat-intro'
/** 通り道の中で休む位置（空いている幅に対する割合）。通り道は専用の行なので、文字の下には重ならない。 */
const SPOTS = [0.3, 0.5, 0.7, 0.92] as const
const HOME = 0.5
/** 足を地面に着けたまま滑らないように、cat.css の歩幅に合わせる。 */
const WALK_PX_S = 72
const RUN_PX_S = 210
const SLEEP_AFTER_MS = 28_000
/** クリックへの反応。無作為に選ぶ（同じものを続けて選ばない）。 */
type Reaction = 'jump' | 'look' | 'turn' | 'stretch' | SitReaction
const SIT_REACTIONS: readonly Reaction[] = ['jump', 'groom', 'tilt', 'flick', 'look', 'turn']
const STAND_REACTIONS: readonly Reaction[] = ['jump', 'look', 'stretch', 'turn']

/**
 * 最初の画面の黒猫。ヒーロー下端（区切り線の上）の専用の行にいるため、
 * 文字やボタンを隠すことはない。
 *
 * - タブで最初の訪問: タイトルが現れるのに合わせて左から歩いてきて、訪問者を見て座る。
 * - 2回目以降: 座る。訪問者が操作しないと居眠りし、ときどき別の位置へ歩く。
 * - クリックか Enter: 跳ねて（寝ているときは起きて伸びをして）、Ask AI を開く。
 * - 隠し機能: 入力欄の外で "neko" か "cat" と入力すると、線の上を走る。
 * - 動きを止める設定のとき: 座ったまま動かない。画面外ではアニメーションを止める。
 */
export function HeroCat({ label }: { label: string }) {
  const runway = useRef<HTMLDivElement>(null)
  const mover = useRef<HTMLDivElement>(null)
  const motion = useMotion()
  const { state, from, send } = useCatMachine('sit')
  const { x, facing, setFacing, place, moveTo } = useCatMover(mover, send, 0)
  const visible = useOnScreen(runway)
  const [ready, setReady] = useState(false)
  const afterArrive = useRef<(() => void) | null>(null)

  const free = useCallback(() => Math.max(0, (runway.current?.clientWidth ?? 0) - CAT_W), [])
  const spot = useCallback((f: number) => Math.round(free() * f), [free])

  // 最初の配置: タブごとに1回だけ登場の歩きを行い、それ以外は定位置に座る。
  // 状態ではなく ref で管理し、再描画で予定した登場が取り消されないようにする。
  const started = useRef(false)
  const introTimer = useRef(0)
  useEffect(() => {
    if (motion === null || started.current) return
    started.current = true
    let introDone = true
    try {
      introDone = sessionStorage.getItem(INTRO_KEY) === '1'
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* 保存領域が使えない場合は、登場の演出を省く */
    }
    if (!motion || introDone) {
      place(spot(HOME))

      setReady(true)
      return
    }
    place(-CAT_W - 24)
    setReady(true)
    introTimer.current = window.setTimeout(() => {
      afterArrive.current = () => send({ type: 'LOOK' })
      moveTo(spot(SPOTS[0]), 'walk', WALK_PX_S)
    }, 450)
  }, [motion, place, spot, moveTo, send])
  useEffect(() => () => window.clearTimeout(introTimer.current), [])

  // 歩いている途中で動きが止められたら、すぐに落ち着かせる。
  useEffect(() => {
    if (motion !== false || !ready) return
    place(Math.min(Math.max(x.current, 0), free()))
    send({ type: 'ARRIVE' })
  }, [motion, ready, place, free, send, x])

  // 移動や時間の決まった姿勢が終わったときの処理。
  useEffect(() => {
    if (state !== 'idle') return
    if (from === 'walk' || from === 'run') {
      const next = afterArrive.current
      afterArrive.current = null
      if (next) next()
      else send({ type: 'REST' })
      return
    }
    const t = window.setTimeout(() => send({ type: 'REST' }), 500)
    return () => window.clearTimeout(t)
  }, [state, from, send])

  // 画面の大きさが変わっても、猫を通り道の中に保つ。
  useEffect(() => {
    const el = runway.current
    if (!el || !('ResizeObserver' in window)) return
    const ro = new ResizeObserver(() => {
      if (state === 'walk' || state === 'run' || x.current < 0) return
      const clamped = Math.min(Math.max(x.current, 0), free())
      if (clamped !== x.current) place(clamped)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [state, free, place, x])

  // 表示されている間、ときどき別の位置へ歩く。
  useEffect(() => {
    if (!motion || !visible || state !== 'sit') return
    const t = window.setTimeout(
      () => {
        const options = SPOTS.map(spot).filter((p) => Math.abs(p - x.current) > CAT_W)
        const to = options[Math.floor(Math.random() * options.length)]
        if (to === undefined) return
        afterArrive.current = Math.random() < 0.5 ? () => send({ type: 'LOOK' }) : null
        moveTo(to, 'walk', WALK_PX_S)
      },
      40_000 + Math.random() * 30_000,
    )
    return () => window.clearTimeout(t)
  }, [motion, visible, state, spot, moveTo, send, x])

  // 周りで操作がないと居眠りする。
  useInactivity(SLEEP_AFTER_MS, () => send({ type: 'DOZE' }), Boolean(motion) && visible)

  // 隠し機能。
  useEffect(() => {
    if (!motion) return
    let buffer = ''
    const onKey = (e: KeyboardEvent) => {
      // 要素でない対象（window へ直接送られたイベントなど）には closest が無い。
      if (
        e.target instanceof Element &&
        e.target.closest('input, textarea, [contenteditable="true"]')
      )
        return
      if (e.key.length !== 1) return
      buffer = (buffer + e.key.toLowerCase()).slice(-4)
      if (!/(neko|cat)$/.test(buffer) || !visible) return
      buffer = ''
      const far = x.current > free() / 2 ? spot(SPOTS[0]) : spot(SPOTS[3])
      if (state === 'sleep') send({ type: 'WAKE' })
      afterArrive.current = () => send({ type: 'JUMP' })
      moveTo(far, 'run', RUN_PX_S)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [motion, visible, state, free, spot, moveTo, send, x])

  const pick = useReactionPicker<Reaction>()
  const turnBack = useRef(0)
  useEffect(() => () => window.clearTimeout(turnBack.current), [])

  function react() {
    const r = pick(state === 'sit' ? SIT_REACTIONS : STAND_REACTIONS)
    if (r === 'jump') {
      // 小さく跳ねる前に、画面の訪問者がいる側を向く。
      setFacing(x.current > free() / 2 ? 'left' : 'right')
      send({ type: 'JUMP' })
    } else if (r === 'turn') {
      // 少しの間だけ反対を向いて、元に戻る。
      const was = facing
      setFacing(was === 'left' ? 'right' : 'left')
      window.clearTimeout(turnBack.current)
      turnBack.current = window.setTimeout(() => setFacing(was), 900)
    } else if (r === 'look') send({ type: 'LOOK' })
    else if (r === 'stretch') send({ type: 'STRETCH' })
    else send({ type: 'FIDGET', pose: r })
  }

  function onActivate() {
    if (motion) {
      if (state === 'sleep') send({ type: 'WAKE' })
      else if (state === 'sit' || state === 'idle') react()
    }
    window.setTimeout(() => window.dispatchEvent(new Event(ASK_OPEN_EVENT)), motion ? 420 : 0)
  }

  return (
    <div
      ref={runway}
      className="pointer-events-none relative h-[58px] w-full sm:h-[76px]"
      aria-hidden={!ready}
    >
      <div
        ref={mover}
        className="absolute bottom-0 left-0 w-[84px] will-change-transform sm:w-[112px]"
        style={{ opacity: ready ? 1 : 0 }}
      >
        <button
          type="button"
          onClick={onActivate}
          aria-label={label}
          title={label}
          tabIndex={ready ? 0 : -1}
          className="pointer-events-auto block w-full cursor-pointer rounded-sm"
        >
          <CatFigure
            state={motion === false ? (state === 'sleep' ? 'sleep' : 'sit') : state}
            from={from}
            facing={facing}
            paused={!visible}
            className="block w-full"
          />
        </button>
      </div>
    </div>
  )
}
