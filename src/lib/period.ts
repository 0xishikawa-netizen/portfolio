/** "YYYY-MM" の期間の計算と表示。 */
import type { LocaleCode } from '@/content/types'

const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

/** 西暦0年からの通し月。差を取るために使う。 */
export function monthIndex(value: string): number {
  const [year, month] = value.split('-').map(Number)
  return (year ?? 0) * 12 + (month ?? 1) - 1
}

/** 開始月と終了月の両方を含む月数。 */
export const countMonths = (start: string, end: string) => monthIndex(end) - monthIndex(start) + 1

export function formatMonth(locale: LocaleCode, value: string): string {
  const [year, month] = value.split('-')
  return locale === 'ja' ? `${year}.${month}` : `${EN_MONTHS[Number(month) - 1]} ${year}`
}

/** 本文に埋め込む表記。例: 2026年9月 / September 2026（short は Sep 2026） */
export function formatMonthInText(locale: LocaleCode, value: string, isShort = false): string {
  const [year, month] = value.split('-').map(Number)
  return new Intl.DateTimeFormat(locale === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric',
    month: isShort ? 'short' : 'long',
    timeZone: 'UTC',
  }).format(Date.UTC(year ?? 0, (month ?? 1) - 1))
}

export function formatPeriod(locale: LocaleCode, start: string, end?: string): string {
  const present = locale === 'ja' ? '現在' : 'Present'
  return `${formatMonth(locale, start)} — ${end ? formatMonth(locale, end) : present}`
}

export const formatMonthCount = (locale: LocaleCode, months: number) =>
  locale === 'ja' ? `${months}カ月` : `${months} mo`
