---
name: add-case-study
description: 新しいケーススタディ（業務経験・個人開発）を追加する手順
---

# ケーススタディの追加

1. 本人から事実を確認する（担当範囲、技術、確認できる数値、公開してよい範囲）。不明な点は推測で埋めない
2. `src/content/ja.ts` と `src/content/en.ts` の `caseStudies` 配列に、同じ `slug` で項目を追加する
   - 構成: overview / challenge / role / approach / implementation / results / learnings / technologies / notes
   - `kind` は `work`（開発実績）か `personal`（個人開発）
   - 開発中なら `status: 'In Development'` を設定し、構想段階の機能はそうと明記する
3. 図が必要なら:
   - 既存の `visual`（`web-app` / `performance` / `ai-workflow` / `concept`）を再利用するか
   - `src/content/types.ts` の `CaseStudyVisual` に種類を追加し、`src/components/visuals/` にコンポーネントを作り、`CaseStudyVisual.tsx` の switch に追加する
   - 実際の業務画面やスクリーンショットは使わない。個人開発の実画面は本人が提供した場合のみ
4. `notes` に守秘・範囲の注記を書く
5. `npm run check` → `npm run preview` で `/achievements/<slug>`（個人開発は `/projects/<slug>`）と英語版 を確認
6. `.claude/skills/pre-publish-check` を実行
