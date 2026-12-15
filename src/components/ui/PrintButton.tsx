'use client'

/** ブラウザの印刷機能を開く。PDF 保存はそこから選べるため、PDF ファイルは配布しない。 */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="mt-5 inline-flex min-h-11 items-center border border-line-strong px-4 text-sm font-medium text-ink hover:border-accent print:hidden"
    >
      {label}
    </button>
  )
}
