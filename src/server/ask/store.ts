import 'server-only'
import { askConfig } from './config'

/**
 * Upstash Redis（無料プラン）の最小限の REST クライアント。fetch だけを使い、SDK に依存しない。
 * どの呼び出しも失敗すると例外を投げ、呼び出し側はサンプルの表示に切り替える。
 */
type Command = (string | number)[]

async function pipeline(commands: Command[]): Promise<unknown[]> {
  const res = await fetch(`${askConfig.redis.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${askConfig.redis.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    cache: 'no-store',
    signal: AbortSignal.timeout(4000),
  })
  if (!res.ok) throw new Error(`store ${res.status}`)
  const data = (await res.json()) as { result?: unknown; error?: string }[]
  // 欠けた応答を「制限なし」と読まないように、件数を確かめる。
  if (!Array.isArray(data) || data.length !== commands.length)
    throw new Error('store: invalid reply')
  return data.map((d) => {
    if (d.error) throw new Error(`store error: ${d.error}`)
    return d.result
  })
}

/** 1回の通信で回数を加算して有効期限を設定する。加算後の値を返す。 */
export async function incrementAll(keys: { key: string; ttl: number }[]): Promise<number[]> {
  const cmds: Command[] = []
  for (const { key, ttl } of keys) {
    cmds.push(['INCR', key])
    cmds.push(['EXPIRE', key, ttl, 'NX'])
  }
  const results = await pipeline(cmds)
  // 件数や有効期限の応答を読めないときは、上限を確認できないので失敗にする。型の変換はしない。
  return keys.map((_, i) => {
    const count = results[i * 2]
    const expiry = results[i * 2 + 1]
    if (typeof count !== 'number' || !Number.isSafeInteger(count) || count < 1)
      throw new Error('store: invalid counter')
    if (expiry !== 0 && expiry !== 1) throw new Error('store: invalid expiry')
    return count
  })
}

export async function getValues(keys: string[]): Promise<(string | null)[]> {
  if (keys.length === 0) return []
  const [result] = await pipeline([['MGET', ...keys]])
  const isValid =
    Array.isArray(result) &&
    result.length === keys.length &&
    result.every((value) => value === null || typeof value === 'string')
  if (!isValid) throw new Error('store: invalid values')
  return result as (string | null)[]
}

export async function setValue(key: string, value: string, ttlSeconds: number): Promise<void> {
  await pipeline([['SET', key, value, 'EX', ttlSeconds]])
}

export async function decrement(key: string): Promise<void> {
  await pipeline([['DECR', key]])
}
