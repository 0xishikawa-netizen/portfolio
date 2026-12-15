export interface RatioRow {
  key: string
  label: string
  /** 先頭側の割合（0〜1） */
  firstShare: number
  /** 例: "8 : 2" */
  value: string
}

/** 2つの内訳を100%積み上げ棒で比べる。塗りと枠の違い、数字の併記で区別する。 */
export function RatioBars({
  rows,
  firstLabel,
  secondLabel,
}: {
  rows: readonly RatioRow[]
  firstLabel: string
  secondLabel: string
}) {
  return (
    <div>
      <ul className="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 border border-accent bg-accent chart-mark" />
          {firstLabel}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 border border-line-strong bg-surface-sunken" />
          {secondLabel}
        </li>
      </ul>
      <ul className="space-y-3">
        {rows.map((row) => (
          <li
            key={row.key}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 sm:grid-cols-[9rem_1fr_6.5rem]"
          >
            <p className="text-sm font-semibold text-ink">{row.label}</p>
            <p className="text-right text-sm whitespace-nowrap text-ink tabular-nums sm:order-last">
              {row.value}
            </p>
            <div aria-hidden="true" className="col-span-2 flex h-4 sm:col-span-1">
              {row.firstShare > 0 ? (
                <span
                  className="border border-accent bg-accent chart-mark"
                  style={{ width: `${row.firstShare * 100}%` }}
                />
              ) : null}
              <span className="flex-1 border border-line-strong bg-surface-sunken chart-mark" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
