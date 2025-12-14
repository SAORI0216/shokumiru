FROM node:20

WORKDIR /app

# package.json だけコピーして依存をインストール
COPY package.json package-lock.json* ./
RUN npm install

# アプリのソースコードをコピー
COPY . .

# Next.js の開発サーバ起動
EXPOSE 3000
CMD ["npm", "run", "dev"]
