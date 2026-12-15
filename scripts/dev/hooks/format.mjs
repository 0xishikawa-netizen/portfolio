/**
 * PostToolUse フック。編集した1ファイルだけを整形し、Lint する。
 * 全体のビルドや型検査は遅いので、ここでは行わない（`npm run check` が担当）。
 * Lint の指摘は終了コード 2 でエージェントへ返し、その場で直せるようにする。
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve, relative } from 'node:path'

const root = resolve(import.meta.dirname, '../../..')
const file = JSON.parse(readFileSync(0, 'utf8') || '{}').tool_input?.file_path
if (!file || !existsSync(file) || relative(root, file).startsWith('..')) process.exit(0)

const run = (bin, args) =>
  spawnSync(resolve(root, 'node_modules/.bin', bin), args, {
    cwd: root,
    encoding: 'utf8',
    timeout: 30_000,
  })

if (/\.(tsx?|mjs|css|json|md)$/.test(file)) run('prettier', ['--write', '--ignore-unknown', file])
if (/\.(tsx?|mjs)$/.test(file)) {
  const lint = run('eslint', ['--no-warn-ignored', file])
  if (lint.status !== 0) {
    console.error(lint.stdout || lint.stderr)
    process.exit(2)
  }
}
