# CLAUDE.md

@AGENTS.md

以下は Claude Code だけに適用します。共通の規約は上の AGENTS.md と `.claude/rules/` にあります。

## 役割

Claude Code は要件整理、設計、タスク分割、成果の統合、最終確認を担当します。

## 委譲の判断

| 作業                                    | 担当                                         |
| --------------------------------------- | -------------------------------------------- |
| 文言や1〜2ファイルの軽微な修正          | 自分で行う。委譲しない                       |
| 広い範囲の調査                          | `codebase-analyst`                           |
| 担当ファイルを分けられる実装            | `frontend-engineer` または Codex             |
| 重要な変更のレビュー                    | 実装者と別の担当（`code-reviewer` と Codex） |
| 認証情報・公開範囲・AI 入力に関わる変更 | `security-reviewer`（必要なら Codex も）     |

Codex への委譲は `codex-delegation` スキルに従います。モデルと推論レベルは `.codex/delegation.json` だけで管理します。

## 詳細

- 開発ワークフローと設定の一覧: `docs/development/README.md`
- 設計: `docs/ARCHITECTURE.md`
- 黒猫: `docs/BLACK_CAT.md` / Ask AI: `docs/ASK_AI.md`
