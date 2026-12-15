/**
 * Ask AI（RAG）の埋め込みを事前生成する。
 *
 *   npm run ask:embed
 *
 * - GEMINI_API_KEY は環境変数か .env.local から読む（表示しない）。
 * - 埋め込むのは src/ask/knowledge.ts の公開ポートフォリオのチャンクだけ。
 * - チャンクごとのコンテンツのハッシュと合わせて src/ask/data/embeddings.{ja,en}.json に書き出す。
 *   変更のないチャンクは再利用するため、小さな修正後の再実行ではほとんど枠を消費しない。
 * - 無料枠のみ（キーは課金を設定していないプロジェクトのものを使う）。
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { GoogleGenAI } from '@google/genai'
import { embeddingConfig } from '../../src/ask/config'
import { getKnowledge } from '../../src/ask/knowledge'
import type { EmbeddingStore } from '../../src/ask/retrieval'
import { loadEnvLocal } from './env'

const BATCH = 20

async function main() {
  loadEnvLocal()
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    console.error('GEMINI_API_KEY is not set (.env.local or environment). Nothing was changed.')
    process.exit(1)
  }
  const ai = new GoogleGenAI({ apiKey })

  for (const locale of ['ja', 'en'] as const) {
    const file = join(process.cwd(), `src/ask/data/embeddings.${locale}.json`)
    const previous = JSON.parse(readFileSync(file, 'utf8')) as EmbeddingStore
    const sameModel =
      previous.model === embeddingConfig.model && previous.dimensions === embeddingConfig.dimensions
    const chunks = getKnowledge(locale)
    const store: EmbeddingStore = {
      model: embeddingConfig.model,
      dimensions: embeddingConfig.dimensions,
      locale,
      generatedAt: new Date().toISOString(),
      chunks: {},
    }
    const todo = chunks.filter((c) => {
      const prev = sameModel ? previous.chunks[c.id] : undefined
      if (prev && prev.hash === c.hash) {
        store.chunks[c.id] = prev
        return false
      }
      return true
    })

    for (let i = 0; i < todo.length; i += BATCH) {
      const batch = todo.slice(i, i + BATCH)
      const res = await ai.models.embedContent({
        model: embeddingConfig.model,
        contents: batch.map((c) => `${c.title}\n${c.text}`),
        config: {
          taskType: 'RETRIEVAL_DOCUMENT',
          outputDimensionality: embeddingConfig.dimensions,
        },
      })
      batch.forEach((c, j) => {
        const values = res.embeddings?.[j]?.values
        if (!values) throw new Error(`No embedding returned for ${c.id}`)
        store.chunks[c.id] = { hash: c.hash, vector: values.map((v) => Math.round(v * 1e6) / 1e6) }
      })
    }

    writeFileSync(file, `${JSON.stringify(store)}\n`)
    console.log(
      `${locale}: ${chunks.length} chunks (${todo.length} embedded, ${chunks.length - todo.length} reused)`,
    )
  }
}

main().catch((err: unknown) => {
  console.error('Embedding failed:', err instanceof Error ? err.message : err)
  process.exit(1)
})
