# 開発エージェント共通ガイド

Claude Code と Codex の両方が読む入口です。人間向けの説明は `docs/development/README.md` にあります。

## プロジェクト

- 石川 達哉の転職用ポートフォリオサイト。Next.js 16（App Router）/ React 19 / TypeScript strict / Tailwind CSS v4
- 日本語（`/`）と英語（`/en`）。ページは静的生成し、実行時処理は Ask AI の `/api/ask` だけ
- 無料枠のみ。認証・DB・有料サービス・有料 API へのフォールバックは追加しない

## 作業前に読む規約

規約の正本は `.claude/rules/` です。Claude Code は自動で読み込みます。Codex は次を自分で読んでください。

| ファイル                           | 読むとき                   |
| ---------------------------------- | -------------------------- |
| `general.md`、`confidentiality.md` | 常に                       |
| `typescript.md`                    | `.ts` `.tsx` `.mjs` を扱う |
| `architecture.md`                  | `src/` を変更する          |
| `styling.md`                       | 画面・CSS を変更する       |
| `content-i18n.md`                  | 表示テキストを変更する     |
| `server-ai.md`                     | API・Ask AI を変更する     |
| `testing.md`                       | テストを書く・実行する     |

## コマンド

```bash
npm run dev           # 開発サーバー
npm run test          # 単体テスト
npm run check:safety  # 公開禁止情報の検査
npm run check         # 安全性・lint・format・型・テスト・ビルド
```

## 禁止事項

- 本人の明示的な指示がない push、本番デプロイ、Git 履歴の書き換え、外部サービス設定の変更
- サンドボックスや承認の回避、他プロジェクト（Aether を含む）の変更
- Codex から別のエージェントへの再委譲（`scripts/codex/run.mjs` を呼ばない）

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
