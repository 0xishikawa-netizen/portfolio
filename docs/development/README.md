# 開発ガイド

## セットアップ

```bash
nvm use          # Node 22（テストは 22.15 以上が必要）
npm ci
npm run dev      # http://localhost:3000
npm run check    # 安全性・lint・format・型・テスト・ビルド
```

任意: `private/denylist.txt`（Git 管理外、1行1語）に公開してはいけない社名・顧客名を書くと、`npm run check:safety` が検出します。

## 構成

| 場所             | 役割                                       |
| ---------------- | ------------------------------------------ |
| `src/`           | アプリケーション（`docs/ARCHITECTURE.md`） |
| `tests/`         | `node:test` の単体テスト                   |
| `scripts/dev/`   | 安全性チェックとフック                     |
| `scripts/codex/` | Codex への委譲                             |

## AI エージェントの設定

| ファイル                                         | 目的                                 | 読み込まれる時                                                                             |
| ------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------ |
| `AGENTS.md`                                      | 両ツール共通の入口                   | Codex は自動。Claude Code は `CLAUDE.md` の `@AGENTS.md` 経由                              |
| `CLAUDE.md`                                      | Claude Code の役割と委譲判断         | セッション開始時                                                                           |
| `.claude/rules/`                                 | 規約の正本                           | `general` `confidentiality` `content-i18n` は常時、他は `paths` に一致するファイルを扱う時 |
| `.claude/skills/`（`.agents/skills` はその参照） | 作業手順                             | 依頼が説明に一致した時                                                                     |
| `.claude/agents/`                                | 専門の担当                           | メインが委譲した時                                                                         |
| `.claude/settings.json`                          | 拒否権限とフック                     | セッション中                                                                               |
| `.codex/delegation.json`                         | 委譲先のモデル・推論・サンドボックス | 委譲の実行時                                                                               |

### Skills

`add-case-study`、`update-content`、`pre-publish-check`、`quality-check`、`browser-verification`、`codex-delegation`、`cross-model-review`。
コードレビューとセキュリティレビューの一般的な手順は、標準の `/code-review`、`/security-review` を使います。

### Subagents

| 名前                | 役割               | 編集       |
| ------------------- | ------------------ | ---------- |
| `codebase-analyst`  | 広い調査           | 不可       |
| `frontend-engineer` | 範囲を決めた実装   | 可         |
| `code-reviewer`     | 設計・品質レビュー | 不可       |
| `security-reviewer` | 安全性レビュー     | 不可       |
| `ui-ux-reviewer`    | 画面と情報設計     | 不可       |
| `codex-coordinator` | Codex への委譲     | 指示書のみ |

バックエンド、AI/RAG、性能、文書の専任は置いていません。対象が小さく、規約（`server-ai.md` など）とレビュー担当で足りるためです。

### Hooks

| 時点                          | スクリプト   | 内容                                                                                    |
| ----------------------------- | ------------ | --------------------------------------------------------------------------------------- |
| 実行前（Bash / Edit / Write） | `guard.mjs`  | push、本番デプロイ、変更を失う Git 操作、サンドボックス回避、`.env`・生成物の編集を拒否 |
| 編集後（Edit / Write）        | `format.mjs` | そのファイルだけを整形し、Lint                                                          |

全体のビルドとテストは `npm run check` で行います。ガードは文字列の一致で判定する補助で、権限設定の代わりではありません。
ファイルの内容に禁止コマンドが含まれる Bash 操作も拒否されます。
`guard.mjs` はコマンドの文字列を見るだけの補助で、スクリプトの中の操作は検出できません。リモートへの送信は、Git 側の `.githooks/` でも止めます(エージェントのシェルから始まった場合だけ。本人の端末からは通ります)。clone した後に一度、次を実行して有効にします。

```bash
git config core.hooksPath .githooks
```

Codex 側のフックは使いません（定義ごとの信頼操作が必要で、守りは `--sandbox` と委譲スクリプトで行うため）。

## 開発の流れ

要件確認 → 影響調査 → 実装 → `npm run check` → 別担当のレビュー → 画面確認 → 文書更新 → 報告。
軽微な文言修正は「実装 → `npm run check`」で構いません。

## 規約の変更

正本の `.claude/rules/` だけを直します。同じ内容を `AGENTS.md` や `CLAUDE.md` に写さないでください。

## 関連文書

- [Codex との協調](codex.md)
- [レビュー基準](review-checklist.md)

## トラブルシューティング

| 症状                       | 対応                                                                    |
| -------------------------- | ----------------------------------------------------------------------- |
| 操作がフックに拒否される   | 表示された理由を確認する。必要な操作は本人が端末で実行する              |
| `npm run ask:check` が失敗 | ベクトルが未生成か古い。`GEMINI_API_KEY` を設定して `npm run ask:embed` |
| Skills や Agents が出ない  | 新しいセッションを開始する                                              |
