# Deployment（Vercel）

ページはすべてビルド時に静的生成（SSG）され、Ask AI の API（`/api/ask`）だけが Vercel Functions として動きます。Vercel の Next.js プリセット（Hobby プラン・無料）がそのまま使えます。

> **注意**: GitHub への公開（push）と Vercel へのデプロイは、本人の承認後に行います。アカウントを新規作成しないこと。

## 公開前チェック

1. `npm run check` が成功する
2. `.claude/skills/pre-publish-check/SKILL.md` の手順で機密情報がないことを確認
3. `npm run preview` で表示を確認

## 1. GitHub リポジトリ

```bash
git remote add origin git@github.com:<your-account>/<repo-name>.git
git push -u origin main
```

公開範囲（Public / Private）はどちらでもデプロイ可能です。Public にする場合はコミット履歴にも機密がないことを確認してください（`git log -p`）。

## 2. Vercel プロジェクト

1. https://vercel.com/new で GitHub リポジトリを Import
2. Framework Preset: **Next.js**（自動検出）
3. Build Command: `npm run build`（`vercel.json` で指定済み）/ Output: 自動
4. Node.js バージョン: 22.x（Project Settings → General）
5. Environment Variables（任意）:
   - `NEXT_PUBLIC_SITE_URL` — 独自ドメインを使う場合のみ設定（例: `https://example.com`）。未設定なら Vercel の本番 URL（`VERCEL_PROJECT_PRODUCTION_URL`）が canonical / OGP / sitemap に使われる
   - Ask AI を動かす場合: `GEMINI_API_KEY`、`UPSTASH_REDIS_REST_URL`、`UPSTASH_REDIS_REST_TOKEN`、`ASK_HASH_SALT`。詳細と無料キーの準備は `docs/ASK_AI.md`。未設定ならチャットは「未設定」と表示し、他のページは通常どおり動く
6. Deploy

### CLI の場合

```bash
npm i -g vercel
vercel login          # 既存アカウントでログイン
vercel                # プレビュー
vercel --prod         # 本番（承認後）
```

## 3. デプロイ後の確認

- `/`、`/en`、各ページ（`/career` など）が表示され、旧 URL（`/work/*`、`/ask-ai`）が転送される
- `/sitemap.xml` と `/robots.txt` の URL が本番ドメインになっている
- OGP: https://www.opengraph.xyz/ などでプレビュー確認
- 存在しない URL で 404 ページが表示される
- `/assistant` で質問すると、参照リンク付きの回答がストリーミング表示される（キー未設定なら「未設定」の表示）
- Vercel の Usage で Functions の実行回数が無料枠内に収まっている

## セキュリティヘッダー

`vercel.json` で `X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`、`Permissions-Policy` を付与しています。
CSP は Next.js のインラインスクリプトとの両立にハッシュ管理が必要なため、現時点では未設定です。

## ロールバック

公開後に問題が出たら、まず直前の正常なデプロイに戻してから原因を調べます。

1. Vercel の Deployments で、直前に正常だったデプロイを選んで本番に戻す(Instant Rollback。CLI なら `vercel rollback`)
2. 本番のトップ、`/en`、`/assistant`、`/resume` を確認する
3. コードは `git revert <コミット>` で打ち消し、`npm run check` を通してから再デプロイする。履歴は書き換えない

Ask AI だけに問題がある場合は、下の緊急停止を使います。公開してはいけない情報が出てしまった場合は、戻すだけでは過去のデプロイの URL に残るため、そのデプロイを削除し、鍵は発行し直します。

## Ask AI の緊急停止

`ASK_AI_ENABLED=false` を設定して再デプロイすると、API は外部AIを一切呼ばず「停止中」を返します。

## 他のホスティング

Ask AI の API があるため、Node.js が動くホスティング（`next start`）が必要です。
