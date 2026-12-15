import 'server-only'

/**
 * Ask AI のサーバー側の設定。秘密情報はここだけで読み、NEXT_PUBLIC_ は使わない。
 *
 * 費用をかけない方針:
 * - Gemini API の無料枠のみ。有料 API や他の提供元を呼ぶ経路はない。
 * - 課金を設定していない Google AI Studio のプロジェクトのキーを使う。無料枠を超えると、
 *   料金は発生せず HTTP 429 が返る。
 * - 永続的な回数制限の保存先（Upstash Redis の無料プラン）が設定されているときだけ回答を生成し、
 *   複数のサーバーレス実行環境にまたがって上限が効くようにする。
 */
const int = (value: string | undefined, fallback: number) => {
  const n = Number.parseInt(value ?? '', 10)
  return Number.isFinite(n) && n >= 0 ? n : fallback
}

export const askConfig = {
  enabled: process.env.ASK_AI_ENABLED !== 'false',
  gemini: {
    apiKey: process.env.GEMINI_API_KEY ?? '',
    model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    maxOutputTokens: int(process.env.ASK_MAX_OUTPUT_TOKENS, 700),
  },
  redis: {
    url: process.env.UPSTASH_REDIS_REST_URL ?? '',
    token: process.env.UPSTASH_REDIS_REST_TOKEN ?? '',
  },
  limits: {
    perVisitorPerMinute: int(process.env.ASK_PER_VISITOR_PER_MINUTE, 4),
    perVisitorDaily: int(process.env.ASK_PER_VISITOR_DAILY, 15),
    globalDaily: int(process.env.ASK_GLOBAL_DAILY, 200),
    globalMonthly: int(process.env.ASK_GLOBAL_MONTHLY, 3000),
  },
  /** 最初の質問（履歴なし）への回答は、無料枠を節約するためにキャッシュする。 */
  cacheTtlSeconds: int(process.env.ASK_CACHE_TTL_SECONDS, 60 * 60 * 24),
  hashSalt:
    process.env.ASK_HASH_SALT || process.env.UPSTASH_REDIS_REST_TOKEN?.slice(0, 16) || 'ask-ai',
  /**
   * Gemini API の無料枠は、EEA、英国、スイスの利用者には提供できない場合がある
   * （Gemini API 追加利用規約）。これらの国からのリクエストは API に送らない。
   */
  blockedCountries: new Set(
    (
      process.env.ASK_BLOCKED_COUNTRIES ??
      'AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH'
    )
      .split(',')
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean),
  ),
}

export const isConfigured = () =>
  Boolean(askConfig.gemini.apiKey && askConfig.redis.url && askConfig.redis.token)
