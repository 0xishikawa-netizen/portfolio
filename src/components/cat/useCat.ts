'use client'

import { useCallback, useEffect, useReducer, useRef, useState, type RefObject } from 'react'
import { poseDuration, transition, type CatEvent, type CatState } from '@/cat/machine'

interface Machine {
  state: CatState
  /** 現在の状態の1つ前の状態（"look" で座った姿勢を保つために使う）。 */
  from?: CatState
}

function reducer(m: Machine, e: CatEvent): Machine {
  const next = transition(m.state, e)
  return next ? { state: next, from: m.state } : m
}

/**
 * 猫の状態機械を React につなぐ。
 * 時間の決まった姿勢（stretch / look / jump）は、DONE で自動的に終わる。
 */
export function useCatMachine(initial: CatState) {
  const [m, send] = useReducer(reducer, { state: initial })
  useEffect(() => {
    const ms = poseDuration[m.state]
    if (!ms) return
    const t = window.setTimeout(() => send({ type: 'DONE' }), ms)
    return () => window.clearTimeout(t)
  }, [m.state])
  return { state: m.state, from: m.from, send }
}

/**
 * 通り道に沿った横方向の移動。外側の要素を CSS の transition で移動する
 * （合成処理だけで済む）。時間は距離 ÷ 速さにして、歩き方が急に見えないようにする。
 * transitionend で ARRIVE を送る。
 */
export function useCatMover(
  wrapperRef: RefObject<HTMLElement | null>,
  send: (e: CatEvent) => void,
  startX: number,
) {
  const x = useRef(startX)
  const [facing, setFacing] = useState<'left' | 'right'>('right')

  const cancelMove = useRef<(() => void) | null>(null)
  const cancel = useCallback(() => {
    cancelMove.current?.()
    cancelMove.current = null
  }, [])
  useEffect(() => cancel, [cancel])

  const place = useCallback(
    (to: number) => {
      const el = wrapperRef.current
      cancel()
      x.current = to
      if (!el) return
      el.dataset.catMover = ''
      el.style.transition = 'none'
      el.style.transform = `translate3d(${to}px,0,0)`
    },
    [wrapperRef, cancel],
  )

  const moveTo = useCallback(
    (to: number, pace: 'walk' | 'run', pxPerSecond: number) => {
      const el = wrapperRef.current
      if (!el) return
      el.dataset.catMover = ''
      cancel()
      const distance = Math.abs(to - x.current)
      if (distance < 2) {
        send({ type: 'ARRIVE' })
        return
      }
      setFacing(to < x.current ? 'left' : 'right')
      send({ type: 'MOVE', pace })
      const ms = (distance / pxPerSecond) * 1000
      // 先に向きの反転を描画してから、移動を始める。
      const frame = requestAnimationFrame(() => {
        el.style.transition = `transform ${ms}ms cubic-bezier(0.25, 0.05, 0.6, 1)` // ゆっくり動き始め、ゆっくり止まる
        el.style.transform = `translate3d(${to}px,0,0)`
        x.current = to
      })
      const done = (ev: TransitionEvent) => {
        if (ev.target !== el || ev.propertyName !== 'transform') return
        el.removeEventListener('transitionend', done)
        send({ type: 'ARRIVE' })
      }
      el.addEventListener('transitionend', done)
      cancelMove.current = () => {
        cancelAnimationFrame(frame)
        el.removeEventListener('transitionend', done)
      }
    },
    [wrapperRef, send, cancel],
  )

  return { x, facing, setFacing, place, moveTo }
}

/** 要素が（一部でも）画面内にある間は true。アニメーションとタイマーの一時停止に使う。 */
export function useOnScreen(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)))
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return visible
}

/** ポインター、キー、スクロール、タッチの入力が `ms` の間ないと `onIdle` を呼ぶ。 */
export function useInactivity(ms: number, onIdle: () => void, enabled: boolean) {
  const cb = useRef(onIdle)
  useEffect(() => {
    cb.current = onIdle
  })
  useEffect(() => {
    if (!enabled) return
    let t = window.setTimeout(() => cb.current(), ms)
    const reset = () => {
      window.clearTimeout(t)
      t = window.setTimeout(() => cb.current(), ms)
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'] as const
    events.forEach((e) => window.addEventListener(e, reset, { passive: true }))
    return () => {
      window.clearTimeout(t)
      events.forEach((e) => window.removeEventListener(e, reset))
    }
  }, [ms, enabled])
}

/**
 * クリックへの反応を無作為に選ぶ。同じものを続けて選ばないので、
 * 猫を何度かつつくと違う動きが見られる。
 */
export function useReactionPicker<T extends string>() {
  const last = useRef<T | null>(null)
  return useCallback((options: readonly T[]): T => {
    const pool = options.length > 1 ? options.filter((o) => o !== last.current) : options
    const pick = pool[Math.floor(Math.random() * pool.length)]!
    last.current = pick
    return pick
  }, [])
}
