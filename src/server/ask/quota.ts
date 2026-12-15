import 'server-only'
import { askConfig } from './config'
import { decrement, getValues, incrementAll, setValue } from './store'

/**
 * 永続的な利用上限（Upstash Redis）。すべての回数は UTC の日・月単位。
 * - burst:   訪問者ごと・1分あたり
 * - visitor: 訪問者ごと・1日あたり
 * - global:  サイト全体の1日あたりと1か月あたり
 * - breaker: 提供元が枠切れを返したときに立てる。翌日（UTC）まで生成を止める
 */
const day = () => new Date().toISOString().slice(0, 10)
const month = () => new Date().toISOString().slice(0, 7)
const minute = () => new Date().toISOString().slice(0, 16)

const secondsUntilNextUtcDay = () => {
  const now = new Date()
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
  return Math.max(60, Math.ceil((next - now.getTime()) / 1000))
}

const keys = {
  breaker: () => `ask:breaker:${day()}`,
  burst: (v: string) => `ask:burst:${v}:${minute()}`,
  visitor: (v: string) => `ask:visitor:${v}:${day()}`,
  globalDay: () => `ask:global:${day()}`,
  globalMonth: () => `ask:global:${month()}`,
}

export type QuotaDecision =
  { ok: true; release: () => Promise<void> } | { ok: false; reason: 'rate-limited' | 'quota' }

/** 生成1回分の枠を確保する。生成しなかった場合は `release()` を呼ぶ。 */
export async function reserve(visitor: string): Promise<QuotaDecision> {
  const [breaker] = await getValues([keys.breaker()])
  if (breaker) return { ok: false, reason: 'quota' }

  const l = askConfig.limits
  const reserved = [
    {
      key: keys.burst(visitor),
      ttl: 120,
      max: l.perVisitorPerMinute,
      reason: 'rate-limited' as const,
    },
    {
      key: keys.visitor(visitor),
      ttl: 60 * 60 * 26,
      max: l.perVisitorDaily,
      reason: 'rate-limited' as const,
    },
    { key: keys.globalDay(), ttl: 60 * 60 * 26, max: l.globalDaily, reason: 'quota' as const },
    {
      key: keys.globalMonth(),
      ttl: 60 * 60 * 24 * 32,
      max: l.globalMonthly,
      reason: 'quota' as const,
    },
  ]
  const values = await incrementAll(reserved)
  const release = async () => {
    await Promise.allSettled(reserved.map((r) => decrement(r.key)))
  }
  const exceeded = reserved.find((r, i) => (values[i] ?? Infinity) > r.max)
  if (exceeded) {
    await release()
    return { ok: false, reason: exceeded.reason }
  }
  return { ok: true, release }
}

/** 提供元の無料枠を使い切った場合、UTC のその日は生成を停止する。 */
export async function tripBreaker(): Promise<void> {
  await setValue(keys.breaker(), '1', secondsUntilNextUtcDay())
}
