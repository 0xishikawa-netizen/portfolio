---
name: pre-publish-check
description: GitHub への push や Vercel へのデプロイ前に、品質と機密情報を確認する手順
---

# 公開前チェック

1. 品質: `npm run check`（公開禁止情報の検査を含む）がすべて成功することを確認する。`private/denylist.txt` に最新の社名・顧客名があることを本人に確認する
2. 機密情報スキャン（リポジトリ全体、`node_modules` `.next` `out` を除く）:
   ```bash
   git ls-files | xargs grep -nIE "@gmail|@yahoo|0[789]0-?[0-9]{4}-?[0-9]{4}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|株式会社|有限会社|Inc\.|Co\., Ltd" || echo "OK: no hits"
   ```
   ヒットしたら内容を確認し、公開してよいものか判断する（資格の発行団体名など公開情報は可）
3. 現職・前職の社名、顧客名、システム名を本人に確認したリストで `grep` する（リスト自体はリポジトリに置かない）
4. PDF・画像の混入確認: `git ls-files | grep -iE "\.(pdf|docx?|xlsx?)$"` が空であること
5. ビルド成果物の確認: `.next/static` に `.map` ファイルがないこと（`find .next/static -name "*.map"`）。クライアントのバンドルに API キーや環境変数の値が含まれていないこと（`grep -rE "AIza|gsk_|UPSTASH" .next/static` が空）
6. Ask AI: `npm run ask:check` が通ること（ベクトルが最新）、キー未設定時に「未設定」と表示されること、`.env.local` がコミットされていないこと、`.next/static` にキーが含まれないこと
7. 黒猫: 文字やボタンに重ならないこと、⏸ ボタンと reduced-motion で静止すること
8. ブラウザ確認: `npm run preview` で日本語・英語、ダーク・ライト、スマホ幅（390px）を目視確認。コンソールエラーがないこと
9. コミット履歴: `git log --format='%an <%ae>%n%s%n%b'` に個人メールや機密がないこと
10. 本人の承認を得てから push / デプロイする
