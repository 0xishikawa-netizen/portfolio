export interface GanttRow {
  key: string
  label: string
  /** 棒の位置と長さだけでは読めないため、期間と月数を文字でも出す */
  period: string
  duration: string
  /** 軸の先頭から何カ月目か（0始まり）と、長さ */
  offset: number
  length: number
  isEmphasized?: boolean
  isMuted?: boolean
}

/**
 * 案件の期間を1本の時間軸に並べる。棒は装飾で、内容は文字で読める。
 */
export function GanttChart({
  rows,
  totalMonths,
  ticks,
  formatRange,
}: {
  rows: readonly GanttRow[]
  totalMonths: number
  ticks: readonly { label: string; offset: number }[]
  /** 期間と月数のつなぎ方（言語で括弧が異なる） */
  formatRange?: (period: string, duration: string) => string
}) {
  const percent = (months: number) => `${(months / totalMonths) * 100}%`
  return (
    <div>
      <ul className="space-y-4">
        {rows.map((row) => (
          <li
            key={row.key}
            className="grid break-inside-avoid gap-x-4 sm:grid-cols-[9rem_1fr] sm:items-center"
          >
            <p className="text-sm font-semibold text-ink">{row.label}</p>
            <div aria-hidden="true" className="relative h-3 bg-surface-sunken">
              <span
                className={`absolute inset-y-0 border chart-mark ${
                  row.isMuted
                    ? 'border-line-strong bg-transparent'
                    : row.isEmphasized
                      ? 'border-accent bg-accent'
                      : 'border-ink-soft bg-ink-soft'
                }`}
                style={{ left: percent(row.offset), width: percent(row.length) }}
              />
            </div>
            <p className="text-sm text-muted tabular-nums sm:col-start-2">
              {formatRange?.(row.period, row.duration) ?? `${row.period} (${row.duration})`}
            </p>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-2 grid gap-x-4 sm:grid-cols-[9rem_1fr]">
        <div className="relative h-5 border-t border-line-strong text-sm text-subtle sm:col-start-2">
          {ticks.map((tick) => (
            <span key={tick.label} className="absolute" style={{ left: percent(tick.offset) }}>
              {tick.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
