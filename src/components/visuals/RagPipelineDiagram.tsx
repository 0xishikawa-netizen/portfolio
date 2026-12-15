'use client'

import { useState } from 'react'
import type { RagCopy } from '@/content/types'
import { Connector, VisualFrame } from './VisualFrame'

type Row = 'build' | 'runtime'
type Node = { row: Row; i: number }

/**
 * リクエスト時の各処理が、ビルド時のどの成果物に依存するか（言語に依存しないよう位置で対応させる）:
 * 質問の埋め込み ↔ 埋め込み（同じモデルと次元数）、検索 ↔ JSON のベクトル、生成・逐次表示 ↔ コンテンツ。
 */
const LINKS: [number, number][] = [
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 0],
]

function related(a: Node | null, b: Node): boolean {
  if (!a) return false
  if (a.row === b.row) return a.i === b.i
  const [rt, bd] = a.row === 'runtime' ? [a.i, b.i] : [b.i, a.i]
  return LINKS.some(([r, d]) => r === rt && d === bd)
}

function Steps({
  row,
  label,
  steps,
  active,
  setActive,
}: {
  row: Row
  label: string
  steps: RagCopy['build']
  active: Node | null
  setActive: (n: Node | null) => void
}) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <ol className="mt-3 grid gap-3 lg:auto-cols-fr lg:grid-flow-col">
        {steps.map((step, i) => {
          const node = { row, i }
          const on = related(active, node)
          return (
            <li
              key={step.title}
              onMouseEnter={() => setActive(node)}
              onMouseLeave={() => setActive(null)}
              className={`relative border p-4 transition-[opacity,border-color,background-color] duration-300 ${
                on ? 'border-ink bg-surface' : 'border-line bg-surface-raised'
              }`}
            >
              <p className={`font-mono text-sm ${on ? 'text-accent' : 'text-subtle'}`}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{step.title}</p>
              <p className="mt-1 text-sm leading-5 text-muted">{step.body}</p>
              {i < steps.length - 1 ? <Connector bp="lg" /> : null}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/**
 * Ask AI の RAG の流れ: ビルド時（ベクトルの事前生成）とリクエスト時。
 * 処理にカーソルを合わせると、もう一方の行の依存先を強調する。文字は常にすべて
 * 表示するため、この操作は補助的なもの。
 */
export function RagPipelineDiagram({ copy }: { copy: RagCopy }) {
  const [active, setActive] = useState<Node | null>(null)
  return (
    <VisualFrame title={copy.title} caption={copy.caption}>
      <div className="grid gap-8">
        <Steps
          row="build"
          label={copy.buildLabel}
          steps={copy.build}
          active={active}
          setActive={setActive}
        />
        <Steps
          row="runtime"
          label={copy.runtimeLabel}
          steps={copy.runtime}
          active={active}
          setActive={setActive}
        />
      </div>
    </VisualFrame>
  )
}
