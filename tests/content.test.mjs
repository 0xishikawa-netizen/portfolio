import { readFileSync } from 'node:fs'
/** 日本語と英語の構成の一致、URL、Ask AI の参照先を確認する。 */
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import { getKnowledge } from '../src/ask/knowledge.ts'
import en from '../src/content/en.ts'
import ja from '../src/content/ja.ts'
import { VUE_PROJECT_MONTHS } from '../src/content/facts.ts'
import { AS_OF, PHASES, PROJECTS } from '../src/content/projects.ts'
import { countMonths } from '../src/lib/period.ts'
import { localePath, parsePath } from '../src/lib/i18n.ts'
import { caseStudyPath, routes } from '../src/lib/routes.ts'
import nextConfig from '../next.config.ts'

const appDir = resolve(import.meta.dirname, '../src/app')
const pagePaths = new Set([...Object.values(routes), ...ja.caseStudies.map(caseStudyPath)])

test('日本語と英語で、ページ構成と事例の並びが一致する', () => {
  assert.deepEqual(
    en.nav.map((n) => n.href),
    ja.nav.map((n) => n.href),
  )
  const identity = (content) => content.caseStudies.map((c) => `${c.kind}:${c.slug}`)
  assert.deepEqual(identity(en), identity(ja))
  assert.equal(en.career.entries.length, ja.career.entries.length)
})

test('ナビゲーションとトップのカードは、存在するページを指す', () => {
  for (const content of [ja, en]) {
    for (const { href } of [...content.nav, ...content.home.strengths, ...content.home.cards])
      assert.ok(pagePaths.has(href), href)
  }
  for (const route of Object.values(routes)) {
    for (const base of ['(ja)', '(en)/en']) {
      const file = resolve(appDir, `${base}${route === '/' ? '' : route}/page.tsx`)
      assert.ok(existsSync(file), file)
    }
  }
})

test('言語の接頭辞を付けたパスは、元の言語とパスに戻せる', () => {
  for (const locale of ['ja', 'en']) {
    for (const path of pagePaths)
      assert.deepEqual(parsePath(localePath(locale, path)), { locale, path })
  }
})

test('Ask AI の知識が指すリンクは、すべて存在するページである', () => {
  for (const locale of ['ja', 'en']) {
    for (const chunk of getKnowledge(locale))
      assert.ok(pagePaths.has(chunk.href), `${chunk.id}: ${chunk.href}`)
  }
})

test('旧 URL は、存在するページへ両言語とも転送する', async () => {
  const redirects = await nextConfig.redirects()
  for (const { source, destination } of redirects) {
    const { path } = parsePath(destination.split('#')[0])
    assert.ok(pagePaths.has(path), `${source} → ${destination}`)
  }
  assert.ok(redirects.some((r) => r.source === '/en/ask-ai'))
})

test('熟練度の百分率や星評価を載せていない', () => {
  for (const content of [ja, en]) assert.doesNotMatch(JSON.stringify(content.skills), /\d+\s*%|★/)
})

test('検索の評価は、実在するチャンクを正解にしている', () => {
  const source = readFileSync(new URL('../scripts/ask/eval.ts', import.meta.url), 'utf8')
  const ids = getKnowledge('ja').map((chunk) => chunk.id)
  const expected = [...source.matchAll(/expect: \[([^\]]*)\]/g)].flatMap((m) =>
    [...m[1].matchAll(/'([^']+)'/g)].map((id) => id[1]),
  )
  assert.ok(expected.length > 0)
  for (const prefix of expected) {
    assert.ok(
      ids.some((id) => id.startsWith(prefix)),
      prefix,
    )
  }
})

test('個人開発の事例は、AI に渡す文章でも個人開発と分かる', () => {
  const chunks = getKnowledge('ja').filter((chunk) => chunk.id.startsWith('cs-portfolio-'))
  assert.ok(chunks.length > 0)
  for (const chunk of chunks) assert.match(chunk.text, /個人開発/, chunk.id)
})

test('案件データと経歴の説明は、日英とも過不足なく対応する', () => {
  const ids = PROJECTS.map((project) => project.id).sort()
  for (const content of [ja, en]) {
    assert.deepEqual(content.career.entries.map((entry) => entry.id).sort(), ids)
  }
})

test('案件の技術は、実務経験の技術一覧と同じ表記である', () => {
  for (const content of [ja, en]) {
    const listed = new Set(
      content.skills.tiers
        .find((tier) => tier.id === 'professional')
        .groups.flatMap((group) => [...group.items, ...(group.more ?? [])]),
    )
    for (const project of PROJECTS) {
      for (const name of project.tech) assert.ok(listed.has(name), `${project.id}: ${name}`)
    }
  }
})

test('参画期間の月数は、職務経歴書の記載と一致する', () => {
  const months = Object.fromEntries(
    PROJECTS.map((p) => [p.id, countMonths(p.start, p.end ?? AS_OF)]),
  )
  assert.deepEqual(months, { public: 17, energy: 7, life: 16, nonLife: 5 })
  // 技術スキルの「計23カ月」は、生命保険と電力の参画期間の合計。
  assert.equal(VUE_PROJECT_MONTHS, 23)
})

test('担当工程は、日英で同じ工程に記載がある', () => {
  for (const entry of ja.career.entries) {
    const other = en.career.entries.find((item) => item.id === entry.id)
    assert.deepEqual(Object.keys(other.phases), Object.keys(entry.phases), entry.id)
    for (const phase of Object.keys(entry.phases)) assert.ok(PHASES.includes(phase), phase)
  }
})

test('実績の数値は facts.ts から埋め込み、本文に直接書かない', () => {
  for (const file of ['ja.ts', 'en.ts']) {
    const source = readFileSync(new URL(`../src/content/${file}`, import.meta.url), 'utf8')
    assert.doesNotMatch(
      source,
      /72\s?(画面|new)|2\.3\s?(秒|s\b)|20(23年1|26年9)月|(January 2023|September 2026)|51\s?(秒|s\b)|23\s?(カ月|months)|約4年/,
      file,
    )
  }
})

test('記載の無い担当や技術を、未経験と断定しない', () => {
  for (const content of [ja, en]) {
    assert.doesNotMatch(content.career.charts.noLabel, /担当なし|Not covered/)
    assert.doesNotMatch(content.skills.matrix.noLabel, /未使用|担当なし|Not used/i)
  }
})

test('AI に渡す経歴は、Claude Code の利用開始月を案件の期間と分けて伝える', () => {
  const chunk = getKnowledge('ja').find((item) => item.id === 'career-public')
  assert.match(chunk.text, /Claude Code の業務利用は 2026\.09 から/)
})

test('職歴の所属変更の説明は、日英とも AI の知識に含める', () => {
  for (const [locale, content] of [
    ['ja', ja],
    ['en', en],
  ]) {
    const chunk = getKnowledge(locale).find((item) => item.id === 'career-energy')
    assert.ok(chunk.text.includes(content.career.charts.gapNote), locale)
  }
})
