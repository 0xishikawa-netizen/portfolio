---
name: cross-model-review
description: 重要な変更を Claude と Codex が独立にレビューし、結果を突き合わせる。大きな設計変更、セキュリティに関わる実装、公開前の最終確認で使う。
---

# 相互レビュー

1. 対象を固定する（ベースコミットと差分）
2. 互いの結果を見せずに、`code-reviewer`（必要なら `security-reviewer`）と Codex の `review` / `final-review` を実行する
3. 指摘を「両方が指摘／片方だけ／判断が違う」に分ける
4. 各指摘をコード・テスト・画面で再現して確かめる。多数決で決めない
5. 採用／不採用／保留と理由を記録する
6. Critical と Major が残る間は完了にしない。再レビューは1回まで

観点は `docs/development/review-checklist.md`。
