# アーキテクチャ

## 方針

- ページはすべて静的生成。実行時の処理は Ask AI の `/api/ask` だけ（`docs/ASK_AI.md`）
- 文章と数値は `src/content/` の型付きデータ。コンポーネントは受け取って表示する
  - 数値は `facts.ts`、技術名は `technologies.ts`、案件の期間・体制・技術環境は `projects.ts` が正本。日英の本文と Ask AI の知識はそこから作る
- ランタイム依存は Next.js、React、フォント、`@google/genai`、Zod、server-only のみ

## ルーティング

| パス（英語は `/en` を付ける）           | 内容                             |
| --------------------------------------- | -------------------------------- |
| `/`                                     | 目次となるホーム                 |
| `/career`                               | 職務経歴と資格（印刷・PDF 保存） |
| `/achievements`、`/achievements/[slug]` | 開発実績                         |
| `/skills`                               | 技術スキル                       |
| `/projects`、`/projects/[slug]`         | 個人開発                         |
| `/profile`                              | プロフィール                     |
| `/assistant`                            | Ask AI                           |
| `/api/ask`                              | Ask AI の API（POST、NDJSON）    |

- パスの定義は `src/lib/routes.ts`。旧 URL（`/work/*`、`/ask-ai`）は `next.config.ts` で転送する
- `(ja)` と `(en)/en` でルートレイアウトを分け、静的 HTML の `lang` を正しく出力する。未知の URL は `global-not-found.tsx`
- ページファイルは薄く、本体は `src/components/views/` を両言語で共有する
- metadata は `src/lib/metadata.ts`、サイトマップは `src/app/sitemap.ts`

## テーマと動き

`src/lib/theme.ts` のインラインスクリプトが描画前に適用する。テーマは保存値がなければライト。
動きは保存値、次に `prefers-reduced-motion` の順で判定し、停止時は `html.motion-off`。

## クライアントコンポーネント

`SiteNav`、`ThemeToggle`、`LocaleSwitch`、`MotionToggle`、`PrintButton`、Ask AI の画面、黒猫、`RagPipelineDiagram`。
それ以外は Server Component。`src/server/` は `server-only` でクライアントへの混入を防ぐ。

## テストと品質

`tests/` は `node:test`。`npm run check` が安全性、lint、format、型、テスト、ビルドを順に実行する。
