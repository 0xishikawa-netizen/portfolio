import type { Metric } from '@/content/types'

/** 事実の一覧。数値を大きくしすぎず、ラベルと並べて読めるようにする。 */
export function MetricList({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col-reverse">
          <dt className="text-sm text-muted">{metric.label}</dt>
          <dd className="text-xl font-semibold text-ink tabular-nums">
            {metric.value}
            {metric.unit ? <span className="ml-1 text-sm font-normal">{metric.unit}</span> : null}
          </dd>
          {metric.detail ? (
            <dd className="order-first text-sm text-subtle">{metric.detail}</dd>
          ) : null}
        </div>
      ))}
    </dl>
  )
}
