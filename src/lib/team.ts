import type { Project } from '@/content/projects'
import type { LocaleCode } from '@/content/types'

/** 開発チーム・チーム・案件全体の人数。別の値なので、それぞれ名前を付けて出す。 */
export function formatTeam(locale: LocaleCode, { team }: Pick<Project, 'team'>): string {
  const approx = locale === 'ja' ? '約' : '~'
  const count = (value: number, isApprox = false) =>
    locale === 'ja' ? `${isApprox ? approx : ''}${value}名` : `${isApprox ? approx : ''}${value}`
  const parts =
    locale === 'ja'
      ? (['開発', 'チーム', '全体'] as const)
      : (['Developers ', 'Team ', 'Project '] as const)
  return [
    `${parts[0]}${count(team.development)}`,
    team.team ? `${parts[1]}${count(team.team, true)}` : null,
    `${parts[2]}${count(team.total, team.isTotalApprox)}`,
  ]
    .filter(Boolean)
    .join(locale === 'ja' ? '／' : ' / ')
}
