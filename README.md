# Tatsuya Ishikawa — Portfolio

ポートフォリオサイト: <https://ti-engineer.vercel.app>

石川 達哉（Software Engineer / Full-Stack Engineer）のポートフォリオサイトです。
採用担当者・技術責任者向けに、経歴・実績・ケーススタディ・スキルを日本語と英語で紹介します。

## 画面

| トップ                                | 開発実績の事例                                         |
| ------------------------------------- | ------------------------------------------------------ |
| ![トップページ](docs/images/home.png) | ![SQL性能改善の事例ページ](docs/images/case-study.png) |

## 構成

```mermaid
flowchart LR
  content[src/content の日英テキスト] --> pages[静的生成ページ]
  content --> knowledge[Ask AI の知識ベースと埋め込み]
  content --> resume[職務経歴書 PDF]
  visitor[閲覧者] --> pages
  visitor -- 質問 --> api["/api/ask (Route Handler)"]
  knowledge --> api
  api --> gemini[Gemini API 無料枠]
  api --> redis[(Upstash Redis: 利用回数の上限)]
```

掲載内容の正本は `src/content/` だけです。ページ、AI の回答に使う知識、PDF をそこから作り、ずれはチェックで検出します。

## 技術スタック

| 分類           | 採用技術                                                       | 備考                                                      |
| -------------- | -------------------------------------------------------------- | --------------------------------------------------------- |
| フレームワーク | Next.js 16（App Router）                                       | ページは静的生成（SSG）、Ask AI の API のみ Route Handler |
| UI             | React 19                                                       | Server Components 中心、必要な箇所のみ Client Component   |
| 言語           | TypeScript 6（strict + noUncheckedIndexedAccess）              |                                                           |
| スタイル       | Tailwind CSS v4                                                | デザイントークンは CSS 変数（`src/app/globals.css`）      |
| フォント       | Inter / JetBrains Mono（`@fontsource`、セルフホスト）          | 日本語は OS 標準フォント                                  |
| 品質           | ESLint 9（eslint-config-next）、Prettier 3                     |                                                           |
| 検証           | Zod 4                                                          | Ask AI のリクエスト検証                                   |
| AI             | Gemini API 無料枠（`@google/genai`）、Upstash Redis 無料プラン | RAG チャット（無料枠の範囲で運用）                        |
| ホスティング   | Vercel（Hobby）                                                |                                                           |

DB・認証・有料サービスは使用していません。ランタイム依存は `next` / `react` / `react-dom` / フォント3種 / `@google/genai` / `zod` / `server-only` です。

## Ask AI（AI Portfolio Assistant）

「AIに質問する」ページ（`/assistant`）や猫のクリックから、このサイトの公開情報だけを根拠に答えるチャットを使えます（RAG: 埋め込み → コサイン類似度検索 → Gemini で生成 → ストリーミング）。個人開発の技術デモで、無料枠のみを使う低コスト構成。APIキー未設定の場合は「未設定」と表示され、サイトの他の部分は通常どおり動きます。設計・環境変数・キーの準備は [docs/ASK_AI.md](docs/ASK_AI.md)。

## 猫のアニメーション

サイトにはオリジナルの猫がいます（ライトは白猫、ダークは黒猫）（SVG + CSS、状態機械で制御）。クリックすると Ask AI が開きます。ヘッダーの ⏸ ボタンでアニメーションを停止できます。設計は [docs/BLACK_CAT.md](docs/BLACK_CAT.md)。

## セットアップ

Node.js 22.15 以上（推奨: 22、`.nvmrc` あり）。

```bash
npm install
npm run dev        # http://localhost:3000
```

## コマンド

| コマンド             | 内容                                                                      |
| -------------------- | ------------------------------------------------------------------------- |
| `npm run dev`        | 開発サーバー                                                              |
| `npm run build`      | 本番ビルド                                                                |
| `npm run test`       | 単体テスト                                                                |
| `npm run check`      | 公開禁止情報の検査、lint、整形、型、テスト、埋め込みと PDF の整合、ビルド |
| `npm run resume:pdf` | 職務経歴書 PDF を作り直す（`npm run build` の後。Google Chrome が必要）   |
| `npm run ask:embed`  | Ask AI の埋め込みを作り直す（`GEMINI_API_KEY` が必要）                    |
| `npm run ask:eval`   | 検索と回答の評価（キーが必要）                                            |

GitHub Actions でも `npm run check` を実行します。

## ページ構成

日本語は `/...`、英語は `/en/...` です。

- ホーム、職務経歴（`/career`）、開発実績（`/achievements`）、技術スキル（`/skills`）
- 個人開発（`/projects`）、プロフィール（`/profile`）、AIに質問する（`/assistant`）、職務経歴書（`/resume`）
- 開発環境と AI エージェントの設定: [docs/development/README.md](docs/development/README.md)

## ディレクトリ構成

```
.
├── CLAUDE.md                 # Claude Code 向けの前提・ルール
├── .claude/
│   ├── rules/                # 機密・コンテンツ・コード規約
│   └── skills/               # 公開前チェック、ケーススタディ追加、コンテンツ更新の手順
├── docs/                     # ARCHITECTURE / ASK_AI / BLACK_CAT / DESIGN_SYSTEM / CONTENT_GUIDE / DEPLOYMENT
├── public/                   # favicon, OGP 画像
├── scripts/
│   ├── assets/               # OGP 画像の元 HTML
│   └── ask/                  # ベクトル生成・整合性チェック・評価
└── src/
    ├── app/
    │   ├── (ja)/             # 日本語ルートレイアウト・ページと各ページ
    │   ├── (en)/en/          # 英語ルートレイアウト・ページ（/en/...）
    │   ├── api/ask/          # Ask AI の API（POST, NDJSON ストリーミング）
    │   ├── global-not-found.tsx
    │   ├── sitemap.ts / robots.ts
    │   └── globals.css       # デザイントークン
    ├── components/
    │   ├── ask/              # チャットパネル・Markdown 表示
    │   ├── cat/              # 黒猫（SVG リグ・ポーズ・配置）
    │   ├── layout/           # ヘッダー・フッター・テーマ/言語切替
    │   ├── ui/               # 再利用 UI
    │   ├── views/            # ページ本体（両言語共通）
    │   └── visuals/          # 概念図・比較図
    ├── ask/                  # Ask AI 共通: 知識ベース・検索・ベクトル JSON
    ├── cat/                  # 黒猫の状態機械
    ├── content/              # 日英コンテンツ（ja.ts / en.ts / types.ts / site.ts / ask/）
    ├── server/ask/           # Ask AI サーバー専用: 上限・キャッシュ・マスク・Gemini 呼び出し
    └── lib/                  # i18n・メタデータ・テーマ等
```

## 内容の更新

文章・数値はすべて `src/content/ja.ts` と `src/content/en.ts` にあります。詳しくは [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)。
連絡先リンク（GitHub / LinkedIn など）は `src/content/site.ts` の `profileLinks` に実在の URL を追加すると Contact セクションに表示されます（空の場合は非表示）。

## デプロイ

[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) を参照してください。

## 機密情報について

業務経験は守秘義務に配慮して一般化しています。顧客名・社名・システム名・業務コード・個人連絡先はリポジトリに含めません。ルールは [.claude/rules/confidentiality.md](.claude/rules/confidentiality.md) を参照してください。

## ライセンス

閲覧と手元での動作確認は自由です。再配布・改変公開・商用利用はできません（[LICENSE](LICENSE)）。
