# LabLink

武村研究室向けの管理 Web アプリです。React と Vite でビルドし、Netlify にデプロイします。

## Requirements

- Node.js 24.22.1
- npm 11

`.node-version` に、2026-10-21 の Node.js セキュリティリリースを固定しています。

## Local development

```sh
cp .env.example .env.local
npm install
npm run dev
```

ローカル開発では Vite が `/api` を `REACT_APP_BASE_URL` に転送し、`REACT_APP_API_KEY` をサーバー側で付加します。これらの値をクライアントコードから参照しないでください。

## Production

Netlify は `netlify.toml` に従って `dist` を公開し、`/api/*` を Netlify Function 経由でバックエンドへ転送します。次の環境変数を Netlify に設定してください。

- `REACT_APP_BASE_URL`: バックエンド API の URL
- `REACT_APP_API_KEY`: バックエンド API キー

API キーはブラウザ用バンドルには含まれません。Netlify では `REACT_APP_API_KEY` を secret として扱い、漏えい履歴がある場合はバックエンド側でローテーションしてください。

Docker で実行する場合は、コンテナ起動時に `BACKEND_URL` と `API_KEY` を環境変数として渡します。

## Verification

```sh
npm run build
npm audit
```
