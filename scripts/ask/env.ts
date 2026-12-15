import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** .env.local を process.env に読み込む（既にある値は上書きしない）。値は表示しない。 */
export function loadEnvLocal() {
  const file = join(process.cwd(), '.env.local')
  if (!existsSync(file)) return
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (m?.[1] && process.env[m[1]] === undefined) {
      process.env[m[1]] = (m[2] ?? '').replace(/^["']|["']$/g, '')
    }
  }
}
