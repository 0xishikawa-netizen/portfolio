import type { PerformanceCopy } from '@/content/types'
import { VisualFrame } from './VisualFrame'

/** 改善前が「数分」としか分からないため、長さや比率にせず同じ大きさの枠で並べる。 */
export function PerformanceCompare({ copy }: { copy: PerformanceCopy }) {
  const sides = [
    { label: copy.beforeLabel, value: copy.beforeValue, note: copy.beforeNote, isAfter: false },
    { label: copy.afterLabel, value: copy.afterValue, note: copy.afterNote, isAfter: true },
  ]

  return (
    <VisualFrame title={copy.title}>
      <div className="space-y-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          {sides.map((side) => (
            <div
              key={side.label}
              className={`border p-4 ${side.isAfter ? 'border-2 border-accent' : 'border-line-strong'}`}
            >
              <dt className="text-sm font-semibold text-subtle">{side.label}</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">{side.value}</dd>
              <dd className="mt-1 text-sm text-muted">{side.note}</dd>
            </div>
          ))}
        </dl>

        <p className="text-sm text-muted">{copy.axisNote}</p>

        <ol className="grid gap-3 sm:grid-cols-2">
          {copy.levers.map((lever, i) => (
            <li key={lever.title} className="border border-line p-4">
              <p className="text-sm font-semibold text-ink">
                <span className="mr-2 text-accent">{i + 1}.</span>
                {lever.title}
              </p>
              <p className="mt-1 text-sm text-muted">{lever.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </VisualFrame>
  )
}
