import type { ConceptCopy } from '@/content/types'
import { VisualFrame } from './VisualFrame'

/** 一般化した構成図。実装済みでない機能だけ破線にする（状態は本文にも書く）。実画面ではない。 */
export function ConceptDiagram({ copy }: { copy: ConceptCopy }) {
  return (
    <VisualFrame title={copy.title} caption={copy.caption} badge={copy.badge}>
      <div className="grid gap-6 lg:grid-cols-5">
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
          {copy.modules.map((m) => (
            <li
              key={m.name}
              className={`border border-line-strong p-5 ${m.state === 'implemented' ? '' : 'border-dashed'}`}
            >
              <p className="font-semibold text-ink">{m.name}</p>
              <p className="mt-1 text-sm text-muted">{m.body}</p>
            </li>
          ))}
        </ul>
        <ol className="space-y-6 lg:col-span-2">
          {copy.layers.map((layer, i) => (
            <li key={layer.name} className="relative border border-line-strong px-4 py-3">
              <p className="font-mono text-sm text-subtle uppercase">{layer.name}</p>
              <p className="mt-1 text-sm text-ink-soft">{layer.items.join(' · ')}</p>
              {i < copy.layers.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[1.2rem] left-1/2 h-3 w-px -translate-x-1/2 bg-line-strong"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </VisualFrame>
  )
}
