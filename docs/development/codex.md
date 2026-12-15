# Claude Code と Codex の協調

## 方式

`codex exec` を `scripts/codex/run.mjs` から呼びます。MCP サーバーや SDK は、常駐や追加依存が必要になるため採用していません。

## 実行

```bash
node scripts/codex/run.mjs review reports/codex/tasks/review.md
node scripts/codex/run.mjs implement reports/codex/tasks/impl.md --cd ../portfolio-codex-impl
```

- モードごとのモデル・推論レベル・サンドボックス・制限時間: `.codex/delegation.json`
- 指示書のひな形: `.claude/skills/codex-delegation/task-template.md`
- レビュー結果の形式: `scripts/codex/review.schema.json`
- 記録: `reports/codex/<タスクID>/`（`meta.json` に実際のモデル・推論・時間・トークン数。Git 管理外）

## 担当の選び方

| 状況                     | 選択                                                           |
| ------------------------ | -------------------------------------------------------------- |
| 軽微な修正               | Claude Code だけ                                               |
| 広い調査                 | `codebase-analyst`、独立した見方が必要なら Codex `investigate` |
| 範囲を区切れる実装       | `frontend-engineer` または Codex `implement`                   |
| 重要な変更               | 実装者と別のモデルがレビュー                                   |
| 設計・安全性の重大な判断 | 両方が独立に評価（`cross-model-review`）                       |

## 権限と安全

- 調査とレビューは読み取り専用。書き込みは専用の git worktree だけ
- `--ignore-user-config` で個人設定と MCP サーバーを読み込ませない
- 再委譲は環境変数で1段に制限する
- 指示書に秘密情報・個人情報・業務資料を含めない

## 利用量

同じタスクは2回まで、レビューの往復は2回まで。フックから Codex を呼ばない。有料 API への切り替えはしない。

## 障害時

| 原因                       | 対応                                              |
| -------------------------- | ------------------------------------------------- |
| CLI がない・古い           | `codex update`                                    |
| 未認証                     | `codex login`（本人が実行）                       |
| モデルが使えない・利用上限 | 原因を報告して止める。別モデルに替えない          |
| タイムアウト・形式不正     | `log.txt` を確認し、指示を小さくして1回だけ再実行 |

Codex が使えないまま進めた作業は、独立レビュー未実施として記録します。

## worktree

```bash
git worktree add ../portfolio-codex-<名前> -b codex/<名前>
git worktree remove ../portfolio-codex-<名前>
```

`.env*` と `private/` は Git 管理外なので複製されません。依存が必要なら worktree 内で `npm ci` を実行します。
