---
name: update-content
description: 経歴・スキル・資格・連絡先リンクなどの文章や数値を更新する手順
---

# コンテンツ更新

1. 変更箇所を `src/content/ja.ts` と `src/content/en.ts` の両方で特定する
2. 事実（数値・期間・名称）を両言語で一致させて更新する。新しい数値は本人に根拠を確認する
3. スキルを追加する場合は、実務 / 個人開発 / 学習中 のどこに属するかを本人に確認する
4. 連絡先リンクは `src/content/site.ts` の `profileLinks` に、本人が指定した実在URLのみ追加する
   ```ts
   export const profileLinks: ProfileLink[] = [
     { kind: 'github', label: 'GitHub', href: 'https://github.com/<本人のアカウント>' },
   ]
   ```
5. 実績の数値・技術名・案件情報は `facts.ts` / `technologies.ts` / `projects.ts` を直し、本文に直書きしない
6. 経験年数など時間で変わる表記（「約4年」「2023.01 — 現在」）は定期的に見直す
7. `npm run check` を実行し、ブラウザで両言語を確認する
