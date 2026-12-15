---
name: codex-delegation
description: Codex に調査・実装・レビューを委譲するときの手順。タスク指示書の作成、実行、結果の検証まで行う。軽微な修正や会話だけの依頼では使わない。
---

# Codex への委譲

## 使う／使わない

- 使う: 独立レビュー、広い調査、担当ファイルを区切れる実装、原因が分からない不具合
- 使わない: 文言の修正、数ファイルの単純な変更、秘密情報や非公開資料が必要な作業

## 手順

1. `task-template.md` を写して `reports/codex/tasks/<名前>.md` を作る。必要な情報だけを書く。個人情報・社名・顧客情報を書かない
2. 実装（`implement` `test` `refactor`）は専用の worktree を作る: `git worktree add ../portfolio-codex-<名前> -b codex/<名前>`
3. 実行: `node scripts/codex/run.mjs <mode> <指示書> [--cd <worktree>]`
4. `reports/codex/<タスクID>/meta.json` で、実際のモデル・推論レベル・サンドボックス・状態を確認する
5. 結果を検証する。実装は `git diff` を読み、`npm run check` を実行してから取り込む
6. 指摘は「採用／不採用／保留」と理由を記録する

## 制限

- 同じタスクの実行は2回まで。レビューの往復は2回まで
- 担当ファイルが重なる作業を同時に走らせない
- 失敗したら原因を報告する。別のモデルに切り替えない。「レビュー済み」と書かない

完了条件: meta.json が `completed` で、結果を検証し、採否を記録している。
