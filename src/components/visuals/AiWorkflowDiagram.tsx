import type { AiWorkflowCopy } from '@/content/types'
import { VisualFrame } from './VisualFrame'

const EMPHASIZED = new Set(['context', 'review'])

/** 一般化した概念図（CSS のみ）。実際の設定ファイルから作ったものではない。 */
export function AiWorkflowDiagram({ copy }: { copy: AiWorkflowCopy }) {
  return (
    <VisualFrame title={copy.title} caption={copy.caption}>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {copy.steps.map((step, i) => (
          <li
            key={step.key}
            className={`relative border p-4 ${
              EMPHASIZED.has(step.key)
                ? 'border-accent/50 bg-accent-soft'
                : 'border-line bg-surface-raised'
            }`}
          >
            <p className="font-mono text-sm text-accent">0{i + 1}</p>
            <p className="mt-2 text-sm font-semibold text-ink">{step.title}</p>
            <p className="mt-1 text-sm text-muted">{step.body}</p>
            {step.key === 'generate' ? (
              <p className="mt-2 font-mono text-sm leading-4 text-subtle">{copy.platformNote}</p>
            ) : null}
          </li>
        ))}
      </ol>

      {/* 番号順に進み、改善の結果を前提の共有へ戻す。 */}
      <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-accent">
        <span className="w-6 border-t border-dashed border-accent" aria-hidden="true" />
        {copy.loopLabel}
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {copy.contextLayers.map((layer) => (
          <li key={layer.name} className="border border-line p-4">
            <p className="font-mono text-sm font-medium text-ink">{layer.name}</p>
            <p className="mt-1 text-sm text-muted">{layer.body}</p>
          </li>
        ))}
      </ul>
    </VisualFrame>
  )
}
