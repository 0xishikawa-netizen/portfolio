import type { AetherCopy } from '@/content/types'
import { VisualFrame } from './VisualFrame'

const Arrow = () => (
  <span aria-hidden="true" className="self-center text-subtle max-sm:rotate-90">
    →
  </span>
)

/** 人の操作と AI の操作が同じ記録に届く経路と、AI から書き込むときの確認手順。 */
export function AetherDiagram({ copy }: { copy: AetherCopy }) {
  return (
    <VisualFrame title={copy.title} caption={copy.caption}>
      {/* 2つの経路が1つの記録に合流する。狭い画面では経路ごとに保存先を示す。 */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <ul className="space-y-6 sm:flex-[2] sm:space-y-2">
          {copy.routes.map((route) => (
            <li key={route.from} className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
              <span className="border border-line p-3 text-sm font-semibold text-ink sm:flex-1">
                {route.from}
              </span>
              <Arrow />
              <span className="border border-line p-3 text-sm text-ink-soft sm:flex-1">
                {route.via}
              </span>
              <span className="contents sm:hidden">
                <Arrow />
                <span className="border-2 border-accent p-3 text-sm font-semibold text-ink">
                  {copy.store}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <span className="hidden self-center sm:block">
          <Arrow />
        </span>
        <p className="hidden place-items-center border-2 border-accent p-3 text-center text-sm font-semibold text-ink sm:grid sm:flex-1">
          {copy.store}
        </p>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {copy.flows.map((flow) => {
          const List = flow.isOrdered ? 'ol' : 'ul'
          return (
            <div key={flow.title}>
              <p className="eyebrow">{flow.title}</p>
              <List
                className={`mt-2 space-y-1 pl-5 text-sm text-ink-soft ${flow.isOrdered ? 'list-decimal' : 'list-disc'}`}
              >
                {flow.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </List>
            </div>
          )
        })}
      </div>
    </VisualFrame>
  )
}
