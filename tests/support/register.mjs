/**
 * Node 標準のテストランナーで TypeScript を直接読むための解決フック。
 * 追加の依存を入れずに、`@/` の別名・拡張子省略・JSON 読み込みに対応する。
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const src = new URL('../../src/', import.meta.url)

const resolveFile = (url) => {
  const path = fileURLToPath(url)
  for (const candidate of [path, `${path}.ts`, `${path}.tsx`, `${path}/index.ts`]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return pathToFileURL(candidate).href
  }
  return null
}

registerHooks({
  resolve(specifier, context, next) {
    // server-only はバンドラー向けの目印なので、テストでは空のモジュールにする。
    if (specifier === 'server-only') return { url: 'data:text/javascript,', shortCircuit: true }
    const base = specifier.startsWith('@/')
      ? new URL(specifier.slice(2), src)
      : specifier.startsWith('.') && context.parentURL?.startsWith('file:')
        ? new URL(specifier, context.parentURL)
        : null
    const url = base && resolveFile(base)
    return url ? { url, shortCircuit: true } : next(specifier, context)
  },
  load(url, context, next) {
    if (url.endsWith('.json')) {
      const source = `export default ${readFileSync(fileURLToPath(url), 'utf8')}`
      return { format: 'module', source, shortCircuit: true }
    }
    return next(url, context)
  },
})
