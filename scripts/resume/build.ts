/**
 * 本番ビルドを起動し、/resume ページを Chrome で PDF にする。
 * 事前に `npm run build` が必要。Chrome の場所は CHROME_PATH で変えられる。
 */
import { execFileSync, spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { resumeHash } from './source'

const root = join(import.meta.dirname, '../..')
const port = 4199
const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
/** 公開してはいけない形の情報。見つかった場合は PDF を作らない。 */
const forbidden = [
  /[\w.+-]+@[\w-]+\.\w+/,
  /\b0\d{1,3}-\d{2,4}-\d{3,4}\b/,
  /〒\s*\d{3}/,
  /localhost/,
]

/** ヘッドレス Chrome は PDF を書き終えても終了しないことがあるため、出力できたかはファイルで判断する。 */
function printToPdf(url: string, file: string): void {
  rmSync(file, { force: true })
  try {
    execFileSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        `--user-data-dir=${profile}`,
        '--no-pdf-header-footer',
        '--virtual-time-budget=8000',
        `--print-to-pdf=${file}`,
        url,
      ],
      { stdio: 'ignore', timeout: 60_000 },
    )
  } catch (error) {
    const isComplete = existsSync(file) && readFileSync(file).subarray(-32).includes('%%EOF')
    if (!isComplete) throw error
  }
}

const server = spawn(join(root, 'node_modules/.bin/next'), ['start', '-p', String(port)], {
  cwd: root,
  stdio: 'ignore',
})
const profile = mkdtempSync(join(tmpdir(), 'resume-chrome-'))
try {
  const pages = [
    ['ja', '/resume'],
    ['en', '/en/resume'],
  ] as const
  const origin = `http://localhost:${port}`
  for (let i = 0; ; i++) {
    const isUp = await fetch(origin).then(
      (r) => r.ok,
      () => false,
    )
    if (isUp) break
    if (i > 60) throw new Error('サーバーが起動しません')
    await sleep(500)
  }
  mkdirSync(join(root, 'public/files'), { recursive: true })
  for (const [locale, path] of pages) {
    const html = await (await fetch(origin + path)).text()
    const body = /<article data-resume[\s\S]*?<\/article>/.exec(html)?.[0]
    if (!body) throw new Error(`${path} の本文がありません`)
    const text = body.replace(/<[^>]+>/g, ' ')
    const found = forbidden.find((pattern) => pattern.test(text))
    if (found) throw new Error(`${path} に公開できない形の文字列があります: ${found}`)
    printToPdf(origin + path, join(root, `public/files/resume-${locale}.pdf`))
  }
  writeFileSync(
    join(import.meta.dirname, 'manifest.json'),
    `${JSON.stringify({ hash: resumeHash() }, null, 2)}\n`,
  )
  console.log('public/files/resume-ja.pdf と resume-en.pdf を作成しました')
} finally {
  server.kill()
  rmSync(profile, { recursive: true, force: true })
}
