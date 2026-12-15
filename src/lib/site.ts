/**
 * メタデータ、sitemap、robots に使う正式なサイトの URL。
 * - NEXT_PUBLIC_SITE_URL: 独自ドメインの場合に明示して設定する。
 * - VERCEL_PROJECT_PRODUCTION_URL: ビルド時に Vercel が設定する。
 * - どちらもなければ localhost（手元のビルド）。
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4173')
).replace(/\/$/, '')
