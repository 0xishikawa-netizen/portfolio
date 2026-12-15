import type { PerformanceCopy } from '@/content/types'

/**
 * このサイトのためだけに書いた説明用の SQL。
 * 業務システムから取ったものではない。テーブル名と列名は一般的な仮の名前。
 */
const SAMPLE = `-- Illustrative sample. Not business code.

-- 1) Measure: read the actual plan, not a guess
EXPLAIN (ANALYZE, BUFFERS)
SELECT ...;

-- 2) Narrow early: filter once, reuse the result
CREATE TEMP TABLE target_orders AS
SELECT id, customer_id
FROM   sample_orders
WHERE  ordered_at >= DATE '2026-01-01'
AND    status IN ('confirmed', 'shipped');

ANALYZE target_orders;

-- 3) Aggregate against the narrowed set
SELECT t.customer_id, SUM(i.amount) AS total
FROM   target_orders t
JOIN   sample_order_items i ON i.order_id = t.id
GROUP  BY t.customer_id;`

const lines = SAMPLE.split('\n').map((text, i) => ({
  id: i,
  text,
  comment: text.trimStart().startsWith('--'),
}))

export function SqlSample({ copy }: { copy: PerformanceCopy }) {
  return (
    <figure className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
        <p className="text-sm font-semibold text-ink">{copy.sampleTitle}</p>
        <span className="font-mono text-sm text-subtle">sample.sql</span>
      </div>
      {/* tabIndex を付けて、横スクロールする領域をキーボードで操作できるようにする */}
      <pre
        tabIndex={0}
        aria-label="SQL sample"
        className="overflow-x-auto bg-surface-sunken px-6 py-5 font-mono text-sm leading-6"
      >
        <code>
          {lines.map((line) => (
            <span
              key={line.id}
              className={`block ${line.comment ? 'text-subtle' : 'text-ink-soft'}`}
            >
              {line.text || ' '}
            </span>
          ))}
        </code>
      </pre>
      <figcaption className="border-t border-line px-6 py-3 text-sm text-caution">
        {copy.sampleDisclaimer}
      </figcaption>
    </figure>
  )
}
