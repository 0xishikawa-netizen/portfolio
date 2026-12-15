import type { CatState } from '@/cat/machine'
import './cat.css'

/**
 * 独自に作った猫の骨組み（横向き、右向き）。画像を使わない SVG のみ。
 * ライトテーマでは白、ダークテーマでは黒（色は CSS 変数だけで指定する）。
 *
 * 動く部分はすべて、自分の関節を (0,0) にして描き、外側の <g> の `translate` 属性で配置する。
 * これで CSS は内側の <g> を関節を中心に回転できる
 * （SVG の transform-origin の初期値は 0 0）。姿勢と歩き方は `data-state` を条件にした CSS だけで表す。
 *
 * 階層:  root（向き） › bob › body（腰を支点にする）
 *               ├ しっぽ（入れ子の4節）
 *               ├ 奥の脚、胴、手前の脚（もも・上腕 › すね・前腕）
 *               └ 頭（耳） — 目のないシルエット
 */
const HIP = { x: 40, y: 52 }
const SHOULDER = { x: 90, y: 50 }
const TAIL_BASE = { x: 31, y: 44 }
const NECK = { x: 97, y: 37 }

function FrontLeg({ cls, dx = 0 }: { cls: string; dx?: number }) {
  return (
    <g transform={`translate(${SHOULDER.x + dx} ${SHOULDER.y})`}>
      <g className={`cat-leg cat-front ${cls}`}>
        <path d="M-4 -5 C-4.2 4 -3.4 12 -2.9 17 L3 17 C3.6 11 4.6 3 4.2 -5 Z" />
        <g transform="translate(0 16.5)">
          <g className="cat-shin">
            <path d="M-2.6 0 L-2.2 17.5 L2.4 17.5 L2.7 0 Z" />
            <ellipse cx="1.6" cy="18.3" rx="3.9" ry="2.2" />
          </g>
        </g>
      </g>
    </g>
  )
}

function BackLeg({ cls, dx = 0 }: { cls: string; dx?: number }) {
  return (
    <g transform={`translate(${HIP.x + dx} ${HIP.y})`}>
      <g className={`cat-leg cat-back ${cls}`}>
        <path d="M-8 -8 C-9 2 -5 12 -1 17 L4.5 16 C6 9 7 0 5 -8 Z" />
        <g transform="translate(1.8 16.2)">
          <g className="cat-shin">
            <path d="M-2.6 0 L-2.2 18.6 L2.3 18.6 L2.8 0 Z" />
            <ellipse cx="1.6" cy="19.3" rx="3.8" ry="2.1" />
          </g>
        </g>
      </g>
    </g>
  )
}

function TailSegment({ n, children }: { n: number; children?: React.ReactNode }) {
  const len = 9.6
  const w = 3.3 - n * 0.32
  return (
    <g className={`cat-tail-${n}`}>
      <path d={`M0 ${-w} L${-len} ${-w + 0.25} L${-len} ${w - 0.25} L0 ${w} Z`} />
      <circle cx={-len} cy="0" r={w - 0.2} />
      <g transform={`translate(${-len} 0)`}>{children}</g>
    </g>
  )
}

export function CatFigure({
  state,
  facing = 'right',
  className = '',
  title,
  from,
  busy,
  paused,
}: {
  state: CatState
  facing?: 'left' | 'right'
  className?: string
  /** 直前の静止状態（"look" で座った姿勢を保つために使う）。 */
  from?: CatState
  /** Ask AI が生成中: しっぽを速くする。 */
  busy?: boolean
  /** 画面外: すべてのアニメーションを止める。 */
  paused?: boolean
  /** 読み上げ用の名前。装飾だけの猫では省略する。 */
  title?: string
}) {
  return (
    <svg
      viewBox="0 0 140 92"
      className={`cat ${className}`}
      data-state={state}
      data-facing={facing}
      data-from={from}
      data-busy={busy ? 'true' : undefined}
      data-paused={paused ? 'true' : undefined}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      overflow="visible"
    >
      <ellipse className="cat-shadow" cx="66" cy="88.6" rx="40" ry="2.2" />
      <g className="cat-root">
        <g className="cat-bob">
          <g className="cat-body">
            <g transform={`translate(${TAIL_BASE.x} ${TAIL_BASE.y})`}>
              <g className="cat-tail">
                <TailSegment n={1}>
                  <TailSegment n={2}>
                    <TailSegment n={3}>
                      <TailSegment n={4}>
                        <TailSegment n={5} />
                      </TailSegment>
                    </TailSegment>
                  </TailSegment>
                </TailSegment>
              </g>
            </g>

            <g className="cat-far">
              <BackLeg cls="cat-bf" dx={4} />
              <FrontLeg cls="cat-ff" dx={-4} />
            </g>

            <path
              className="cat-torso"
              d="M28 49 C26 38 36 31 52 32.5 C66 33.8 80 31 92 31.5 C102 32 106 40 104 49 C102 57 95 60.5 86 61 C72 62 56 62.5 44 60.5 C34 59 29 55.5 28 49 Z"
            />

            <BackLeg cls="cat-bn" />
            <FrontLeg cls="cat-fn" />

            <g transform={`translate(${NECK.x} ${NECK.y})`}>
              <g className="cat-head">
                <path d="M-8 6 C-6 -2 -1 -8 6 -9 L10 3 C6 8 0 11 -6 10 Z" />
                <g className="cat-ear cat-ear-far">
                  <path d="M3 -13 L5.5 -25 L11.5 -15 Z" />
                </g>
                <path d="M2 -9 C2 -16 7 -20 13 -20 C20 -20 24.5 -15.5 24.5 -9.5 C24.5 -4 21 -0.5 15.5 0 C9 0.6 2.2 -2 2 -9 Z" />
                <path d="M23 -11 C27 -10.6 28.4 -6.6 26.6 -4.4 C25.6 -3.2 23.6 -3.4 22.6 -4 Z" />
                <g className="cat-ear cat-ear-near">
                  <path d="M12 -18.5 L17.5 -30 L21.5 -16.5 Z" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}
