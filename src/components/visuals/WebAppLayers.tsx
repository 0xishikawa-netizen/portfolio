import type { WebAppCopy } from '@/content/types'
import { TagList } from '@/components/ui/primitives'
import { Connector, VisualFrame } from './VisualFrame'

/** 担当範囲を一般化した図。実際のシステム構成ではない。 */
export function WebAppLayers({ copy }: { copy: WebAppCopy }) {
  return (
    <VisualFrame title={copy.title} caption={copy.caption}>
      <ol className="grid gap-3 md:grid-cols-3">
        {copy.layers.map((layer, i) => (
          <li key={layer.name} className="relative border border-line bg-surface-raised p-5">
            <p className="font-mono text-sm text-accent uppercase">{layer.name}</p>
            <ul className="mt-4 space-y-2">
              {layer.items.map((item) => (
                <li key={item} className="bg-surface px-3 py-2 text-sm text-ink-soft">
                  {item}
                </li>
              ))}
            </ul>
            {i < copy.layers.length - 1 ? <Connector bp="md" /> : null}
          </li>
        ))}
      </ol>
      <div className="mt-4 border border-dashed border-line-strong p-5">
        <p className="font-mono text-sm text-subtle uppercase">{copy.crossCuttingLabel}</p>
        <div className="mt-3">
          <TagList items={copy.crossCutting} label={copy.crossCuttingLabel} />
        </div>
      </div>
    </VisualFrame>
  )
}
