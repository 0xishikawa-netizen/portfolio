/**
 * 事前生成した埋め込みが、現在の公開コンテンツと一致しない場合は失敗する
 * （`npm run ask:embed` を実行せずに、チャンクを追加・削除・編集した場合）。
 * API キーは不要。`npm run check` の一部。
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { embeddingConfig } from '../../src/ask/config'
import { getKnowledge } from '../../src/ask/knowledge'
import type { EmbeddingStore } from '../../src/ask/retrieval'

let problems = 0
for (const locale of ['ja', 'en'] as const) {
  const store = JSON.parse(
    readFileSync(join(process.cwd(), `src/ask/data/embeddings.${locale}.json`), 'utf8'),
  ) as EmbeddingStore
  const chunks = getKnowledge(locale)
  const stale = chunks.filter((c) => store.chunks[c.id]?.hash !== c.hash).map((c) => c.id)
  const orphan = Object.keys(store.chunks).filter((id) => !chunks.some((c) => c.id === id))
  const wrongModel =
    store.model !== embeddingConfig.model || store.dimensions !== embeddingConfig.dimensions
  if (stale.length || orphan.length || wrongModel) {
    problems++
    console.error(
      `${locale}: ${stale.length} missing/stale, ${orphan.length} orphaned${wrongModel ? ', model mismatch' : ''}`,
    )
    if (stale.length) console.error(`  stale: ${stale.join(', ')}`)
  } else {
    console.log(`${locale}: ${chunks.length} chunks, embeddings up to date`)
  }
}
if (problems) {
  console.error('Run `npm run ask:embed` to regenerate embeddings.')
  process.exit(1)
}
