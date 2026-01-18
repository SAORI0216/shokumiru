# teamB_final-project

## 初回セットアップ
### frontend の依存インストール

このプロジェクトでは ローカルに Node.js をインストールする必要はありません。
Next.js の依存関係は Docker を利用してインストールします。
```
cd frontend
docker run -it -v "$(pwd):/app" -w /app node:20 npm install
```
※ Docker Desktop を起動してから、最初の1回だけ実行してください。
※ 以降は docker compose up -d で自動的に frontend が起動します。

## 環境変数（.env）の設定

このプロジェクトでは Firebase / Stripe / OpenAI / Redis / PostgreSQL / JWT などの
機密情報を .env ファイルで管理します。

① プロジェクト直下に .env を作成
```
FIREBASE_API_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

OPENAI_API_KEY=
STRIPE_SECRET_KEY=
JWT_SECRET_KEY=
```

② backend/.env を作成
```
DATABASE_URL=postgresql://postgres:password@db:5432/appdb
REDIS_HOST=redis
REDIS_PORT=6379

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

STRIPE_SECRET_KEY=
OPENAI_API_KEY=
JWT_SECRET_KEY=
```

③ frontend/.env.local
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_FIREBASE_API_KEY=
```

API キーなどの値は別途共有します。

## コード品質管理

VSCode ESLint / Prettier
- 開発者が書きやすくするためのもの
- 保存時整形・エラー表示
- その人のPCのみで動作

docker compose run frontend-lint (ESLint)
- チーム全体の品質統一
- プロジェクト全ファイルを lint
- 全員同じ結果になる

docker compose run frontend-format (prettier)
- PR 前の最終整形
- プロジェクト全ファイルを自動整形
- 全員同じ結果になる

### 実行コマンド（必要な時だけ）
🔍 Lint（コードチェック）
```
docker compose run --rm frontend-lint
```

🎨 Format（全体自動整形）
```
docker compose run --rm frontend-format
```