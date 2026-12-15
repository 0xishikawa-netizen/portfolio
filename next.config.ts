import type { NextConfig } from 'next'

/**
 * ポートフォリオの全ページは、ビルド時に静的生成する（SSG）。
 * Vercel Function として動くのは Ask AI の API（/api/ask）だけ。
 * docs/ARCHITECTURE.md と docs/DEPLOYMENT.md を参照。
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
  // 旧構成の URL を、対応する新しいページへ移す。
  redirects: async () => {
    const moved = [
      ['/work/database-performance', '/achievements/sql-performance'],
      ['/work/business-web-application', '/achievements/business-web-app'],
      ['/work/ai-assisted-development', '/achievements/ai-development-standard'],
      ['/work/reservation-management', '/projects/reservation'],
      ['/work/ai-portfolio-assistant', '/projects/portfolio'],
      ['/ask-ai', '/projects/portfolio#ask-ai'],
    ] as const
    return moved.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `/en${source}`, destination: `/en${destination}`, permanent: true },
    ])
  },
  experimental: {
    // ルートレイアウトが2つあるため必要（日本語は "/"、英語は "/en"）。
    globalNotFound: true,
  },
}

export default nextConfig
