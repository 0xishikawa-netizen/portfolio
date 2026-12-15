/** クライアント（操作性）とサーバー（強制）で共有する Ask AI の上限値。 */
export const askLimits = {
  /** 利用者の1メッセージの最大文字数。 */
  messageChars: 500,
  /** 会話の履歴として送るメッセージの最大数（新しい質問を含む）。 */
  historyMessages: 7,
  /** 履歴に残す回答側の1メッセージの最大文字数。 */
  assistantChars: 1500,
  /** リクエスト本文の最大バイト数。 */
  bodyBytes: 16 * 1024,
} as const

/** 質問ごとに検索で取得するチャンク数。 */
export const retrievalTopK = 5

/** 埋め込みの設定。変更した場合は `npm run ask:embed` が必要。 */
export const embeddingConfig = {
  model: 'gemini-embedding-001',
  dimensions: 768,
} as const

/** /api/ask が改行区切りの JSON で逐次送るイベント。 */
export type AskSource = { n: number; id: string; title: string; href: string; score: number }

export type AskEvent =
  | { type: 'sources'; sources: AskSource[]; retrieval: 'vector' | 'keyword'; cached: boolean }
  | { type: 'delta'; text: string }
  | { type: 'done'; model?: string }
  | { type: 'error'; code: AskErrorCode }

export type AskErrorCode =
  | 'invalid'
  | 'too-large'
  | 'forbidden'
  | 'not-configured'
  | 'disabled'
  | 'region'
  | 'rate-limited'
  | 'quota'
  | 'provider-error'
