import 'server-only'
import { createHash } from 'node:crypto'
import { askConfig } from './config'

/**
 * 個人情報や秘密情報に見える文字列は、外部 API に送る前に必ずマスクする
 * （無料枠の入力は、提供元が確認する場合がある）。
 */
const patterns: { re: RegExp; label: string }[] = [
  { re: /[\w.+-]+@[\w-]+(\.[\w-]+)+/g, label: '[EMAIL]' },
  { re: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/g, label: '[AWS_KEY]' },
  { re: /\b(sk|pk|rk)-[A-Za-z0-9_-]{16,}\b/g, label: '[API_KEY]' },
  { re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/g, label: '[TOKEN]' },
  { re: /\bAIza[0-9A-Za-z_-]{30,}\b/g, label: '[API_KEY]' },
  { re: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, label: '[JWT]' },
  {
    re: /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g,
    label: '[PRIVATE_KEY]',
  },
  { re: /\b(?:\d[ -]?){13,16}\b/g, label: '[NUMBER]' },
  // 区切りはハイフン、空白、点、括弧のどれでも検出する。
  {
    re: /(?:\+81[-. ]?\(?0?\)?[-. ]?|\(?0)\d{1,4}\)?[-. ]?\(?\d{1,4}\)?[-. ]?\d{3,4}\b/g,
    label: '[PHONE]',
  },
  { re: /\b\d{3}-\d{4}\b/g, label: '[POSTAL]' },
  { re: /\b(password|passwd|pwd|secret|token|api[_-]?key)\s*[:=]\s*\S+/gi, label: '$1=[REDACTED]' },
]

export function redact(text: string): { text: string; redacted: boolean } {
  // 全角の英数字や記号でも検出できるよう、正規化してから調べる。数字の間の各種ダッシュはハイフンにそろえる。
  const normalized = text.normalize('NFKC').replace(/(?<=\d)[‐‑‒–—―−ー](?=\d)/g, '-')
  let out = normalized
  for (const { re, label } of patterns) out = out.replace(re, label)
  return { text: out, redacted: out !== normalized }
}

export function clientIp(headers: Headers): string {
  return (
    headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  )
}

export function hashKey(value: string): string {
  return createHash('sha256').update(`${askConfig.hashSalt}:${value}`).digest('hex').slice(0, 32)
}

export function isBlockedRegion(headers: Headers): boolean {
  const country = headers.get('x-vercel-ip-country')?.toUpperCase()
  // Vercel 上で地域を判定できない場合は、利用させない。手元の実行には地域の情報が無い。
  if (!country) return Boolean(process.env.VERCEL)
  return askConfig.blockedCountries.has(country)
}

/** 別サイトからの POST を拒否する（他のオリジンから無料枠を悪用する CSRF 型の攻撃への対策）。 */
export function isSameOrigin(headers: Headers): boolean {
  const origin = headers.get('origin')
  const host = headers.get('x-forwarded-host') || headers.get('host')
  if (!origin || !host) return false
  try {
    const url = new URL(origin)
    const protocol = headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
    return url.host === host && (!protocol || url.protocol === `${protocol}:`)
  } catch {
    return false
  }
}
