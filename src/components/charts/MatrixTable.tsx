export interface MatrixGroup {
  title?: string
  /** true は ●、false は —、文字列はその内容を出す */
  rows: readonly { label: string; cells: readonly (boolean | string)[] }[]
}

/**
 * 行と列の対応を示す表。色に頼らず、読み上げ用の語も持つ。
 * 狭い画面では表だけを横にスクロールし、行の見出しを固定する。
 */
export function MatrixTable({
  caption,
  rowHeader,
  columns,
  groups,
  yesLabel,
  noLabel,
}: {
  caption: string
  rowHeader: string
  columns: readonly { key: string; label: string; note?: string }[]
  groups: readonly MatrixGroup[]
  yesLabel: string
  noLabel: string
}) {
  const sticky = 'sticky left-0 bg-surface-raised py-2 pr-2 text-left'
  return (
    // キーボードでも横にスクロールできるよう、領域に焦点を当てられるようにする。
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={caption}>
      <table aria-label={caption} className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr className="[&>th]:border-b [&>th]:border-line-strong">
            <th scope="col" className={`${sticky} font-semibold text-subtle`}>
              {rowHeader}
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="min-w-11 px-0.5 py-2 font-semibold whitespace-nowrap text-ink sm:min-w-16 sm:px-1"
              >
                {column.label}
                {column.note ? (
                  <span className="block font-normal text-subtle tabular-nums">{column.note}</span>
                ) : null}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group, index) => (
          <tbody key={group.title ?? index}>
            {group.title ? (
              <tr>
                <th
                  scope="rowgroup"
                  colSpan={columns.length + 1}
                  className="pt-4 pb-1 text-left font-semibold text-accent"
                >
                  {/* 横にスクロールしても分類名が残るようにする。 */}
                  <span className="sticky left-0">{group.title}</span>
                </th>
              </tr>
            ) : null}
            {group.rows.map((row) => (
              <tr key={row.label} className="break-inside-avoid [&>*]:border-b [&>*]:border-line">
                <th scope="row" className={`${sticky} font-medium text-ink`}>
                  {row.label}
                </th>
                {row.cells.map((cell, column) => (
                  <td key={columns[column]?.key} className="px-0.5 py-2 text-center sm:px-1">
                    {typeof cell === 'string' ? (
                      <span className="text-ink-soft">{cell}</span>
                    ) : (
                      <>
                        <span aria-hidden="true" className={cell ? 'text-accent' : 'text-subtle'}>
                          {cell ? '●' : '—'}
                        </span>
                        <span className="sr-only">{cell ? yesLabel : noLabel}</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  )
}
