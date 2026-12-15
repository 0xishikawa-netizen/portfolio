---
name: quality-check
description: コード変更後や完了報告の前に、品質ゲートを実行して結果を報告する。説明や調査だけの依頼では使わない。
---

# 品質チェック

1. `npm run check`（安全性 → lint → format → 型 → テスト → ビルド）
2. Ask AI の知識が変わる変更なら `npm run ask:check`（ベクトル未生成なら失敗する。理由を報告し、通ったことにしない）
3. 依存を変えたら `npm audit --omit=dev`
4. 画面の変更があれば `browser-verification` へ
5. 失敗は原因を直す。ルールの無効化やテストの削除で通さない

報告には、実行したコマンド、結果、未実施の確認を書く。
