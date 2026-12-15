import type { LocaleCode } from '@/content/types'
import { getKnowledge, type KnowledgeChunk } from './knowledge'

/**
 * 有料の基盤を使わない RAG の検索:
 * - ベクトル検索（主）: 事前生成したチャンクの埋め込みとのコサイン類似度
 *   （src/ask/data/embeddings.{ja,en}.json。`npm run ask:embed` で作る）。
 *   リクエスト時に埋め込むのは訪問者の質問だけ。
 * - キーワード検索（代替）: 単語（英字）と文字の2文字組（日本語）を使う BM25。
 *   埋め込みの API が使えないときだけ使う。API は呼び出さない。
 */

export function tokenize(text: string): string[] {
  const lower = text.toLowerCase().normalize('NFKC')
  const tokens: string[] = []
  for (const m of lower.matchAll(/[a-z0-9][a-z0-9.+#/-]*/g))
    tokens.push(m[0].replace(/[.\-/]+$/, ''))
  for (const m of lower.matchAll(/[぀-ヿ㐀-鿿]+/g)) {
    const s = m[0]
    if (s.length === 1) tokens.push(s)
    for (let i = 0; i < s.length - 1; i++) tokens.push(s.slice(i, i + 2))
  }
  return tokens
}

interface Bm25Index {
  docs: { chunk: KnowledgeChunk; tf: Map<string, number>; len: number }[]
  df: Map<string, number>
  avgLen: number
}

const indexes: Partial<Record<LocaleCode, Bm25Index>> = {}

function getIndex(locale: LocaleCode): Bm25Index {
  const existing = indexes[locale]
  if (existing) return existing
  const docs = getKnowledge(locale).map((chunk) => {
    const toks = tokenize(`${chunk.title}\n${chunk.text}`)
    const tf = new Map<string, number>()
    for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1)
    return { chunk, tf, len: toks.length }
  })
  const df = new Map<string, number>()
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1)
  const avgLen = docs.reduce((s, d) => s + d.len, 0) / Math.max(docs.length, 1)
  return (indexes[locale] = { docs, df, avgLen })
}

export interface Retrieved {
  chunk: KnowledgeChunk
  score: number
}

export function keywordSearch(locale: LocaleCode, query: string, k = 6): Retrieved[] {
  const { docs, df, avgLen } = getIndex(locale)
  const q = [...new Set(tokenize(query))]
  const N = docs.length
  const k1 = 1.4
  const b = 0.75
  return docs
    .map((d) => {
      let score = 0
      for (const t of q) {
        const f = d.tf.get(t)
        if (!f) continue
        const n = df.get(t) ?? 0
        const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5))
        score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)))
      }
      return { chunk: d.chunk, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, k)
}

export interface EmbeddingStore {
  model: string
  dimensions: number
  locale: LocaleCode
  generatedAt: string
  chunks: Record<string, { hash: string; vector: number[] }>
}

export function cosine(a: readonly number[], b: readonly number[]): number {
  let dot = 0
  let na = 0
  let nb = 0
  const n = Math.min(a.length, b.length)
  for (let i = 0; i < n; i++) {
    const x = a[i] ?? 0
    const y = b[i] ?? 0
    dot += x * y
    na += x * x
    nb += y * y
  }
  return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0
}

/** 保存されたベクトルが現在のテキストから作られたチャンク（ハッシュが一致するもの）。 */
export function freshVectors(locale: LocaleCode, store: EmbeddingStore) {
  return getKnowledge(locale).flatMap((chunk) => {
    const entry = store.chunks[chunk.id]
    return entry && entry.hash === chunk.hash ? [{ chunk, vector: entry.vector }] : []
  })
}

export function vectorSearch(
  locale: LocaleCode,
  store: EmbeddingStore,
  queryVector: readonly number[],
  k = 5,
): Retrieved[] {
  return freshVectors(locale, store)
    .map(({ chunk, vector }) => ({ chunk, score: cosine(queryVector, vector) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
}
