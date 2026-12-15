/**
 * 言語に依存しない、サイト全体の設定。
 *
 * profileLinks: サイトの持ち主が持つ、実在を確認した URL だけを追加する
 * （GitHub、LinkedIn、公開用の連絡先など）。
 * 一覧が空の場合、連絡先の欄は何も表示しない（仮のボタンを置かない）。
 */
export type ProfileLinkKind = 'github' | 'linkedin' | 'email' | 'website' | 'blog'

export interface ProfileLink {
  kind: ProfileLinkKind
  label: string
  href: string
}

export const profileLinks: ProfileLink[] = [
  { kind: 'github', label: 'GitHub', href: 'https://github.com/0xishikawa-netizen' },
]

export const siteOwner = {
  nameJa: '石川 達哉',
  nameEn: 'Tatsuya Ishikawa',
  locality: 'Fukuoka',
  country: 'JP',
} as const

/**
 * 個人開発の事例ページに出すソースコードのリンク（slug → URL）。
 * 公開リポジトリで、秘密情報や依頼元の名称を含まないことを本人が確認したものだけを登録する。
 */
/** 公開用の職務経歴書。`npm run resume:pdf` で作り直す。 */
export const resumeFiles = {
  ja: '/files/resume-ja.pdf',
  en: '/files/resume-en.pdf',
} as const

export const projectRepositories: Partial<Record<string, string>> = {
  portfolio: 'https://github.com/0xishikawa-netizen/portfolio',
  reservation: 'https://github.com/0xishikawa-netizen/reservation-management-system',
}
