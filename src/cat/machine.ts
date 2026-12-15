/**
 * 黒猫の振る舞いを有限状態機械で表す。
 *
 * フレームワークに依存しない純粋な関数で、`transition(state, event)` は次の状態を返し、
 * 現在の状態で許されないイベントには `null` を返す。タイマー、移動、描画は
 * React 側（useCat）、姿勢と歩き方は CSS（cat.css）が担当する。
 *
 *            MOVE                ARRIVE
 *   idle ───────────▶ walk/run ─────────▶ idle
 *    │ ▲   REST            DOZE           WAKE           DONE
 *    │ └── sit ◀──────── idle   sit ─────▶ sleep ──────▶ stretch ─────▶ idle
 *    │ POKE / LOOK                                      ▲
 *    └──────────▶ look / jump ── DONE ──▶ idle ─────────┘
 *
 *   sit ── FIDGET ──▶ groom / tilt / flick ── DONE ──▶ sit   （クリックへの小さな反応）
 */
export const catStates = [
  'idle',
  'walk',
  'run',
  'sit',
  'sleep',
  'stretch',
  'look',
  'jump',
  'groom',
  'tilt',
  'flick',
] as const
export type CatState = (typeof catStates)[number]

export type CatEvent =
  | { type: 'MOVE'; pace: 'walk' | 'run' }
  | { type: 'ARRIVE' }
  | { type: 'REST' } // idle → sit
  | { type: 'DOZE' } // sit → sleep
  | { type: 'WAKE' } // sleep → stretch
  | { type: 'LOOK' } // 顔を向ける（後ろを振り返る・訪問者を見る）
  | { type: 'JUMP' }
  | { type: 'DONE' } // 時間の決まった姿勢（stretch、look、jump）が終わった
  | { type: 'STAND' } // sit → idle
  | { type: 'STRETCH' } // idle → stretch
  | { type: 'FIDGET'; pose: SitReaction } // sit → groom / tilt / flick → sit

/** 座ったまま行う小さな反応。終わると `sit` に戻る。 */
export type SitReaction = 'groom' | 'tilt' | 'flick'

type Table = {
  [S in CatState]?: Partial<Record<CatEvent['type'], CatState | ((e: CatEvent) => CatState)>>
}

const pace = (e: CatEvent): CatState => (e.type === 'MOVE' ? e.pace : 'walk')

const fidget = (e: CatEvent): CatState => (e.type === 'FIDGET' ? e.pose : 'sit')

const table: Table = {
  idle: { MOVE: pace, REST: 'sit', LOOK: 'look', JUMP: 'jump', DOZE: 'sleep', STRETCH: 'stretch' },
  walk: { ARRIVE: 'idle', MOVE: pace },
  run: { ARRIVE: 'idle', MOVE: pace },
  sit: { DOZE: 'sleep', STAND: 'idle', LOOK: 'look', JUMP: 'jump', MOVE: pace, FIDGET: fidget },
  sleep: { WAKE: 'stretch' },
  stretch: { DONE: 'idle' },
  look: { DONE: 'idle', MOVE: pace },
  jump: { DONE: 'idle' },
  groom: { DONE: 'sit', DOZE: 'sleep' },
  tilt: { DONE: 'sit' },
  flick: { DONE: 'sit' },
}

export function transition(state: CatState, event: CatEvent): CatState | null {
  const next = table[state]?.[event.type]
  if (!next) return null
  return typeof next === 'function' ? next(event) : next
}

/** 時間の決まった姿勢の長さ（ミリ秒）。CSS のアニメーションと一致させる。 */
export const poseDuration: Partial<Record<CatState, number>> = {
  stretch: 1800,
  look: 1400,
  jump: 900,
  groom: 2400,
  tilt: 1500,
  flick: 1100,
}

/** 移動の速さ（1秒あたりの CSS ピクセル）。 */
export const speed = { walk: 70, run: 230 } as const
