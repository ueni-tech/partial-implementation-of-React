# React部分導入ハンズオン

レガシーjQuery環境のECサイトにReactで新機能（商品レビュー機能）を部分導入するハンズオンプロジェクトです。

## プロジェクト構成

```
project-root/
├── index.html              # 既存のjQueryベース商品ページ
├── styles.css              # 既存スタイル
├── legacy.js               # jQuery既存機能
├── package.json            # 依存関係
├── vite.config.js          # Vite設定
├── src/
│   ├── main.jsx                    # Reactエントリーポイント（複数のマウントポイントを管理）
│   ├── reviews/                    # レビュー機能
│   │   ├── ReviewApp.jsx          # メインコンポーネント
│   │   ├── ReviewList.jsx         # レビュー一覧
│   │   ├── ReviewForm.jsx         # 投稿フォーム
│   │   └── styles/
│   │       └── review.css         # レビュー用スタイル
│   └── recommendations/            # おすすめ商品機能
│       ├── RecommendationApp.jsx  # メインコンポーネント
│       ├── RecommendationList.jsx # 商品一覧
│       ├── ProductCard.jsx        # 商品カード
│       └── styles/
│           └── recommendation.css # おすすめ商品用スタイル
└── docs/
    └── HANDSON.md         # ハンズオン資料
```

## クイックスタート

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` が自動的に開きます。

**注意：**
- Viteは`legacy/index.html`をルートとして使用します
- この時点では、まだReactコンポーネントが作成されていないため、レビューセクションは表示されません。これは正常です。

### 3. ハンズオンの開始

**重要：このプロジェクトは、実際に自分でコードを書いて実装するハンズオン形式です。**

詳細な手順については、**[docs/HANDSON.md](docs/HANDSON.md)** を参照してください。

手順書に従って、以下のファイルを自分で作成していきます：

**パート1: レビュー機能**
- `react-features/reviews/ReviewList.jsx` - レビュー一覧コンポーネント
- `react-features/reviews/ReviewForm.jsx` - レビュー投稿フォームコンポーネント
- `react-features/reviews/ReviewApp.jsx` - メインコンポーネント
- `react-features/reviews/index.jsx` - 機能のエントリーポイント
- `react-features/reviews/styles/review.css` - レビュー用スタイル（既に配置済み）

**パート2: おすすめ商品機能**
- `react-features/recommendations/ProductCard.jsx` - 商品カードコンポーネント
- `react-features/recommendations/RecommendationList.jsx` - 商品一覧コンポーネント
- `react-features/recommendations/RecommendationApp.jsx` - メインコンポーネント
- `react-features/recommendations/index.jsx` - 機能のエントリーポイント
- `react-features/recommendations/styles/recommendation.css` - おすすめ商品用スタイル

**共通**
- `react-features/main.jsx` - 全機能のエントリーポイント（複数のマウントポイントを管理）
- `react-features/shared/` - 共通コンポーネント（必要に応じて作成）

### 4. ビルド（本番用）

実装が完了したら、以下のコマンドでビルドできます：

**通常のビルド：**
```bash
npm run build
```

**本番環境用ビルド（推奨）：**
```bash
npm run build:prod
```

`build:prod` コマンドは、以下を実行します：
1. Reactアプリをビルド（`dist/react-app.js`）
2. `legacy/index.html`を`dist/index.html`にコピーし、スクリプトタグを本番用に変更
3. 静的ファイル（`styles.css`、`legacy.js`）を `dist/` にコピー

**重要なポイント：**
- 開発用の `index.html` は変更されません（開発を続けることができます）
- `dist/` ディレクトリに完全な本番環境が生成されます
- 本番環境には `dist/` ディレクトリ内のファイルのみをデプロイします

詳細なデプロイ手順については、[docs/HANDSON.md](docs/HANDSON.md) の「本番環境への反映」セクションを参照してください。

## 技術スタック

- React 18
- Vite 5
- jQuery 3.7.1（既存環境）
- ローカルストレージ（データ永続化）

## 機能

- 商品詳細ページ（jQueryベース）
- カート追加機能（jQuery）
- 商品レビュー機能（React）
  - レビュー一覧表示
  - レビュー投稿フォーム
  - ローカルストレージでのデータ永続化
