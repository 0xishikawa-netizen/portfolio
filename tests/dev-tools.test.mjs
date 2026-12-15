/** 開発基盤（フック、安全性チェック、Codex 委譲）の振る舞いを確認する。 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import {
  childEnvironment,
  isDedicatedWorktree,
  isVersionAtLeast,
  parseArguments,
  resolveTaskFile,
  validateReview,
} from '../scripts/codex/run.mjs'

const root = resolve(import.meta.dirname, '..')
const run = (script, { input = '', args = [], env = {} } = {}) =>
  spawnSync('node', [join(root, script), ...args], {
    input,
    encoding: 'utf8',
    env: { ...process.env, ...env },
  })
const guard = (tool_name, tool_input) =>
  run('scripts/dev/hooks/guard.mjs', { input: JSON.stringify({ tool_name, tool_input }) }).status
// 禁止コマンドを文字列のまま書くと、このファイルを扱う操作自体がガードに拒否されるため、分割して組み立てる。
const command = (...words) => words.join(' ')

test('ガードはリモート送信・本番反映・サンドボックス回避を拒否する', () => {
  const blocked = [
    command('git', 'push'),
    command('vercel', 'deploy', '--' + 'prod'),
    command('codex', '-s', 'danger-' + 'full-access'),
  ]
  for (const value of blocked) assert.equal(guard('Bash', { command: value }), 2, value)
  assert.equal(guard('Bash', { command: 'git status' }), 0)
})

test('ガードは .env と生成物の編集を拒否し、.env.example は許可する', () => {
  assert.equal(guard('Write', { file_path: '/p/.env.local' }), 2)
  assert.equal(guard('Edit', { file_path: '/p/node_modules/a.js' }), 2)
  assert.equal(guard('Edit', { file_path: '/p/.env.example' }), 0)
})

test('安全性チェックは鍵らしき文字列を検出し、値は出力しない', () => {
  const dir = mkdtempSync(join(root, '.safety-'))
  try {
    const file = join(dir, 'leak.txt')
    const fake = `AIza${'x'.repeat(35)}`
    writeFileSync(file, fake)
    const result = run('scripts/dev/check-safety.mjs', { args: [file] })
    assert.equal(result.status, 1)
    assert.ok(!result.stderr.includes(fake))
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('委譲先からの再委譲は拒否する', () => {
  const result = run('scripts/codex/run.mjs', { env: { PORTFOLIO_DELEGATION_DEPTH: '1' } })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /再委譲/)
})

test('CLI の最低バージョンは数値として比較する', () => {
  assert.equal(isVersionAtLeast('0.177.4', '0.177.1'), true)
  assert.equal(isVersionAtLeast('0.99.0', '0.177.1'), false)
})

test('形の崩れたレビュー結果は受け付けない', () => {
  const schema = JSON.parse(readFileSync(join(root, 'scripts/codex/review.schema.json'), 'utf8'))
  assert.throws(() => validateReview('{"summary":"x","findings":[{"id":"1"}]}', schema))
  assert.deepEqual(validateReview('{"summary":"x","findings":[]}', schema).findings, [])
})

test('モデル名は設定ファイル以外に書かれていない', () => {
  const { model } = JSON.parse(readFileSync(join(root, '.codex/delegation.json'), 'utf8'))
  const paths = ['scripts', 'tests', '.claude', '.github', 'AGENTS.md', 'CLAUDE.md']
  const found = spawnSync('git', ['grep', '-l', '--untracked', model, '--', ...paths], {
    cwd: root,
    encoding: 'utf8',
  })
  assert.equal(found.stdout.trim(), '')
})

test('指示書は専用ディレクトリの外やリンク先を受け付けない', () => {
  const tasks = mkdtempSync(join(root, '.safety-'))
  try {
    writeFileSync(join(tasks, 'ok.md'), 'x')
    symlinkSync(join(root, 'README.md'), join(tasks, 'link.md'))
    assert.ok(resolveTaskFile(join(tasks, 'ok.md'), tasks))
    assert.equal(resolveTaskFile(join(tasks, 'link.md'), tasks), null)
    assert.equal(resolveTaskFile(join(root, 'README.md'), tasks), null)
  } finally {
    rmSync(tasks, { recursive: true, force: true })
  }
})

test('本体やその中のディレクトリは、書き込み先にできない', () => {
  assert.equal(isDedicatedWorktree(root, root), false)
  assert.equal(isDedicatedWorktree(join(root, 'src'), root), false)
})

test('引数の書き間違いは、実行せずに失敗する', () => {
  assert.throws(() => parseArguments(['review', 'a.md', '--cd=../x']))
  assert.throws(() => parseArguments(['review', 'a.md', '--cd']))
  assert.equal(parseArguments(['review', 'a.md', '--cd', '../x']).cwd, '../x')
})

test('子プロセスへ API キーを渡さない', () => {
  const env = childEnvironment({ PATH: '/bin', CODEX_API_KEY: 'x', OPENAI_API_KEY: 'y' })
  assert.deepEqual(Object.keys(env).sort(), ['PATH', 'PORTFOLIO_DELEGATION_DEPTH'])
})

test('レビュー結果の型違いと余分な項目を拒否する', () => {
  const schema = JSON.parse(readFileSync(join(root, 'scripts/codex/review.schema.json'), 'utf8'))
  const valid = Object.fromEntries(schema.properties.findings.items.required.map((k) => [k, 'x']))
  Object.assign(valid, { severity: 'Minor', confidence: 'high', line: 1 })
  const check = (finding) =>
    validateReview(JSON.stringify({ summary: '', findings: [finding] }), schema)
  assert.equal(check(valid).findings.length, 1)
  for (const change of [{ line: '1' }, { confidence: 'sure' }, { extra: 1 }]) {
    assert.throws(() => check({ ...valid, ...change }), JSON.stringify(change))
  }
})

test('強制削除の指定は、書き方が違っても拒否し、確認だけの指定は通す', () => {
  for (const flag of ['-fd', '-xdf', '--force']) {
    assert.equal(guard('Bash', { command: command('git', 'clean', flag) }), 2, flag)
  }
  assert.equal(guard('Bash', { command: command('git', 'clean', '-nd') }), 0)
  assert.equal(guard('Bash', { command: command('codex', '--' + 'yolo') }), 2)
})

test('ガードは、フォルダや設定の指定をはさんだ書き方も拒否し、無関係な指定は通す', () => {
  const sub = 'pu' + 'sh'
  const hooks = 'core.hooks' + 'Path'
  const agent = 'CLAUDE' + 'CODE'
  const blocked = [
    command('git', '-C', '/tmp/x', sub),
    command('git', '-c', 'a.b=c', sub),
    command('git', '-C', '"/tmp/a b"', 'reset', '--' + 'hard'),
    command('git', '-C', '/tmp/x', 'clean', '-fd'),
    command('git', '-c', `${hooks}=/dev/null`, 'status'),
    command('git', 'config', hooks, '/dev/null'),
    command('env', '-u', agent, 'sh', 'x.sh'),
    command('unset', agent),
    `${agent}= sh x.sh`,
  ]
  for (const value of blocked) assert.equal(guard('Bash', { command: value }), 2, value)
  const allowed = [
    command('git', '-C', '/tmp/x', 'status'),
    command('git', 'stash', sub),
    command('git', 'config', '--get', hooks),
  ]
  for (const value of allowed) assert.equal(guard('Bash', { command: value }), 0, value)
})

test('Git の送信前フックは、エージェントのシェルからの送信だけを止める', () => {
  const hook = join(root, '.githooks', 'pre-' + 'pu' + 'sh')
  const status = (extra) =>
    spawnSync('sh', [hook], { env: { PATH: process.env.PATH, ...extra } }).status
  assert.equal(status({ CLAUDECODE: '1' }), 1)
  assert.equal(status({ CODEX_SANDBOX: 'seatbelt' }), 1)
  assert.equal(status({}), 0)
})
