/** 公開用 PDF が現在の掲載内容から作られたものかを確認する(サーバーもブラウザも不要)。 */
import { existsSync, readFileSync } from 'node:fs'
import { resumeHash } from './source'

const manifest = new URL('./manifest.json', import.meta.url)
const files = ['resume-ja.pdf', 'resume-en.pdf'].map(
  (name) => new URL(`../../public/files/${name}`, import.meta.url),
)

const isFresh =
  existsSync(manifest) &&
  JSON.parse(readFileSync(manifest, 'utf8')).hash === resumeHash() &&
  files.every((file) => existsSync(file))

if (!isFresh) {
  console.error(
    '公開用の職務経歴書が古いか、ありません。npm run build のあと npm run resume:pdf を実行してください。',
  )
  process.exit(1)
}
console.log('resume: PDF is up to date')
