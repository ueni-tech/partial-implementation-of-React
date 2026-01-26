# React部分導入ハンズオン手順書

## 目次

1. [プロジェクト概要](#プロジェクト概要)
2. [環境セットアップ](#環境セットアップ)
3. [既存コードの確認](#既存コードの確認)
4. [実装ステップ](#実装ステップ)
   - [ステップ1: レビュー一覧コンポーネントの作成](#ステップ1-レビュー一覧コンポーネントの作成)
   - [ステップ2: レビュー投稿フォームコンポーネントの作成](#ステップ2-レビュー投稿フォームコンポーネントの作成)
   - [ステップ3: メインコンポーネントの作成](#ステップ3-メインコンポーネントの作成)
   - [ステップ4: エントリーポイントの作成](#ステップ4-エントリーポイントの作成)
5. [動作確認](#動作確認)
6. [発展課題](#発展課題)

---

## プロジェクト概要

### 目的

このハンズオンでは、既存のjQueryベースのECサイトに、Reactで複数の新機能を部分導入する方法を体験します。

**重要：この手順書では、実際に自分でコードを書いて実装していきます。**

### 実装する機能

**機能1: 商品レビュー機能**
- レビュー一覧の表示
- レビュー投稿フォーム
- ローカルストレージを使ったデータ永続化

**機能2: おすすめ商品機能**
- おすすめ商品一覧の表示
- 商品カードの表示
- カート追加機能との連携

### プロジェクト構造（フォルダ分け）

レガシーコードとReact機能を明確に分離し、機能ごとにフォルダを分けます：

```
project/
├── legacy/                     # 既存のjQueryベースコード
│   ├── index.html             # 商品詳細ページ
│   ├── legacy.js              # jQuery既存機能
│   └── styles.css             # 既存スタイル
├── react-features/             # React機能（新規追加）
│   ├── reviews/               # レビュー機能
│   │   ├── index.jsx         # 機能のエントリーポイント
│   │   ├── ReviewList.jsx    # レビュー一覧
│   │   ├── ReviewForm.jsx    # 投稿フォーム
│   │   └── styles/
│   │       └── review.css    # レビュー用スタイル
│   ├── recommendations/       # おすすめ商品機能
│   │   ├── index.jsx         # 機能のエントリーポイント
│   │   ├── RecommendationList.jsx # 商品一覧
│   │   ├── ProductCard.jsx   # 商品カード
│   │   └── styles/
│   │       └── recommendation.css # おすすめ商品用スタイル
│   ├── shared/                # 共通コンポーネント
│   │   ├── Button.jsx        # 共通ボタンコンポーネント
│   │   └── Modal.jsx         # 共通モーダルコンポーネント
│   └── main.jsx              # 全機能のエントリーポイント
├── vite.config.js
├── build-prod.js
└── package.json
```

**重要なポイント：**
- `legacy/`フォルダ：既存のjQueryコードを集約
- `react-features/`フォルダ：すべてのReact機能を管理
- 各機能フォルダに`index.jsx`：機能のエントリーポイントとして機能をエクスポート
- `shared/`フォルダ：複数の機能で使用する共通コンポーネント
- `main.jsx`：各機能の`index.jsx`をインポートしてマウント

### 前提知識

- HTML/CSS/JavaScriptの基礎知識
- Reactの基礎（コンポーネント、useState、useEffect）
- npmの基本的な使い方

---

## 環境セットアップ

### 1. Node.jsのインストール確認

```bash
node --version
npm --version
```

Node.js 18以上、npm 9以上を推奨します。

### 2. プロジェクトの依存関係をインストール

```bash
npm install
```

これにより、以下のパッケージがインストールされます：

- `react` - Reactライブラリ
- `react-dom` - React DOMレンダラー
- `vite` - ビルドツール
- `@vitejs/plugin-react` - Vite用Reactプラグイン

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` が自動的に開きます。

**注意：この時点では、まだReactコンポーネントが作成されていないため、レビューセクションは表示されません。これは正常です。**

---

## 既存コードの確認

実装を始める前に、既存のコードを確認しましょう。

### `legacy/index.html`

商品詳細ページのHTMLです。以下の要素が含まれています：

- ヘッダー（ナビゲーション）
- 商品情報表示エリア
- **Reactアプリをマウントする場所**（複数のマウントポイント）
  - `<div id="review-app-root"></div>` - レビュー機能用
  - `<div id="recommendation-app-root"></div>` - おすすめ商品機能用
- フッター
- Reactアプリのスクリプト読み込み（`/react-features/main.jsx`）

### `legacy/legacy.js`

jQueryで実装された既存機能です：

- カート追加機能
- ローカルストレージへの保存
- 成功メッセージの表示

このファイルを参考に、ローカルストレージの使い方を理解しましょう。

### `legacy/styles.css`

既存のスタイルシートです。各機能用のスタイルは、`react-features/`内の各機能フォルダの`styles/`ディレクトリに定義されます。

### 確認ポイント

1. `legacy/index.html`に`<div id="review-app-root"></div>`があることを確認
2. `legacy/legacy.js`でローカルストレージがどのように使われているか確認
3. プロジェクト構造を理解する（`legacy/`と`react-features/`に分離された構造）
4. `react-features/`フォルダ内の構造を確認

---

## 実装ステップ

ここから実際にコードを書いていきます。各ステップでファイルを作成し、動作確認をしながら進めましょう。

**重要：機能ごとにフォルダを分けて管理します。まずレビュー機能から実装し、その後おすすめ商品機能を追加します。**

---

## パート1: レビュー機能の実装

### ステップ1: レビュー機能フォルダの作成と一覧コンポーネントの作成

#### 目標

レビュー一覧を表示するコンポーネントを作成します。

#### 作業内容

1. `react-features/reviews/` フォルダは既に作成されています
2. `react-features/reviews/styles/` フォルダも既に作成されています（`review.css`が配置済み）
3. `react-features/reviews/ReviewList.jsx` ファイルを作成します

以下の要件を満たすコンポーネントを実装してください：

   **要件：**
   - コンポーネント名は `ReviewList`
   - `reviews` というpropsを受け取る（配列）
   - レビューがない場合（`reviews.length === 0`）は、「まだレビューがありません。最初のレビューを投稿してみませんか？」というメッセージを表示
   - レビューがある場合は、レビュー一覧を表示
   - 各レビューには以下の情報を表示：
     - 名前（`review.name`）
     - 日付（`review.date`）
     - コメント（`review.comment`）
   - レビュー一覧のタイトルに「レビュー一覧 (X件)」と表示（Xはレビューの数）
   - `map`メソッドを使ってレビューをリスト表示
   - 各レビューに一意の`key`を設定（`review.id`を使用）

   **ヒント：**
   - Reactコンポーネントの基本構造：
     ```jsx
     function ReviewList({ reviews }) {
       // ここにロジックを書く
       return (
         // ここにJSXを書く
       );
     }
     export default ReviewList;
     ```
   - 条件分岐には `if` 文または三項演算子を使用
   - `map`メソッドで配列をループ処理
   - CSSクラス名は `review-list`、`review-item` など、`react-features/reviews/styles/review.css` に定義されているクラスを使用
   - CSSファイルをインポート：`import './styles/review.css';`

   **使用するCSSクラス（参考）：**
   - `.review-list` - レビュー一覧のコンテナ
   - `.review-list-title` - タイトル
   - `.review-list-empty` - レビューがない場合のメッセージ
   - `.review-item` - 各レビューアイテム
   - `.review-item-header` - レビューのヘッダー（名前と日付）
   - `.review-item-name` - レビュー投稿者の名前
   - `.review-item-date` - レビューの日付
   - `.review-item-comment` - レビューのコメント

#### チェックポイント

- [ ] ファイルが正しく作成されたか
- [ ] コンポーネントが正しくエクスポートされているか
- [ ] propsが正しく受け取れているか
- [ ] レビューがない場合のメッセージが表示されるか
- [ ] レビューがある場合に一覧が表示されるか

#### 動作確認方法

この時点では、まだ他のコンポーネントと接続していないため、直接確認はできません。次のステップで接続します。

---

### ステップ2: レビュー投稿フォームコンポーネントの作成

#### 目標

レビューを投稿するためのフォームコンポーネントを作成します。

#### 作業内容

1. `react-features/reviews/ReviewForm.jsx` ファイルを作成します

2. 以下の要件を満たすコンポーネントを実装してください：

   **要件：**
   - コンポーネント名は `ReviewForm`
   - `onReviewSubmit` というpropsを受け取る（関数）
     - **注意：この`onReviewSubmit`は次のステップ（ステップ3）で実装される親コンポーネント（`ReviewApp`）から渡されます。今はpropsとして受け取るだけの実装をしてください。**
   - 名前入力フィールド（`<input type="text">`）
   - コメント入力フィールド（`<textarea>`）
   - 送信ボタン（`<button type="submit">`）
   - `useState` を使って、名前とコメントの状態を管理
   - フォーム送信時（`onSubmit`）に以下を実行：
     - デフォルトのフォーム送信を防ぐ（`e.preventDefault()`）
     - バリデーション：名前とコメントが空でないか確認
     - 空の場合は `alert` でエラーメッセージを表示
     - 新しいレビューオブジェクトを作成：
       ```javascript
       {
         id: Date.now(), // 一意のID
         name: name.trim(), // 名前（前後の空白を削除）
         comment: comment.trim(), // コメント（前後の空白を削除）
         date: new Date().toLocaleString('ja-JP') // 現在の日時
       }
       ```
     - `onReviewSubmit` を呼び出して親コンポーネントにデータを渡す
       - **例：`onReviewSubmit(newReview)` のように呼び出す**
     - フォームをリセット（名前とコメントを空文字列に）

   **ヒント：**
   - `useState` のインポート：`import { useState } from 'react';`
   - 状態の定義例：
     ```jsx
     const [name, setName] = useState('');
     const [comment, setComment] = useState('');
     ```
   - フォーム要素の `value` と `onChange` を設定
   - CSSクラス名は `review-form`、`review-form-input` など、`react-features/reviews/styles/review.css` に定義されているクラスを使用
   - CSSファイルをインポート：`import './styles/review.css';`

   **使用するCSSクラス（参考）：**
   - `.review-form` - フォームのコンテナ
   - `.review-form-title` - フォームのタイトル
   - `.review-form-group` - 入力フィールドのグループ
   - `.review-form-label` - ラベル
   - `.review-form-input` - テキスト入力フィールド
   - `.review-form-textarea` - テキストエリア
   - `.review-form-submit` - 送信ボタン
   - `.btn`、`.btn-primary` - ボタンのスタイル（既存のスタイル）

#### チェックポイント

- [ ] ファイルが正しく作成されたか
- [ ] `useState` が正しく使われているか
- [ ] フォームの各フィールドが正しく動作するか
- [ ] バリデーションが正しく機能するか
- [ ] `onReviewSubmit`プロップを受け取る実装がされているか
- [ ] フォーム送信時に `onReviewSubmit` を呼び出す実装がされているか

**注意：この時点では、親コンポーネント（`ReviewApp`）がまだ実装されていないため、`onReviewSubmit`の動作確認は次のステップ（ステップ3）で行います。**

---

### ステップ3: メインコンポーネントの作成

#### 目標

レビュー機能全体を管理するメインコンポーネントを作成します。

#### 作業内容

1. `react-features/reviews/ReviewApp.jsx` ファイルを作成します
2. `react-features/reviews/index.jsx` ファイルを作成します（機能のエントリーポイント）

**重要：まず`ReviewApp.jsx`を実装し、その後`index.jsx`を作成します。**

### ReviewApp.jsx の実装

以下の要件を満たすコンポーネントを実装してください：

   **要件：**
   - コンポーネント名は `ReviewApp`
   - `useState` でレビューリストを管理（初期値は空配列 `[]`）
   - `useEffect` でコンポーネントマウント時にローカルストレージからレビューを読み込む
   - ローカルストレージにレビューを保存する関数 `saveReviews` を作成
   - 新しいレビューを追加する関数 `handleReviewSubmit` を作成
   - `ReviewForm` と `ReviewList` コンポーネントをインポートして使用
   - インポートパス：`import ReviewList from './ReviewList';`、`import ReviewForm from './ReviewForm';`
   - CSSファイルをインポート：`import './styles/review.css';`
   - 初期データとして、以下の2件のレビューを設定（ローカルストレージにデータがない場合）：
     ```javascript
     [
       {
         id: 1,
         name: '山田太郎',
         comment: 'とても良い商品でした。品質も良く、長く使えそうです。',
         date: '2024/01/15 10:30'
       },
       {
         id: 2,
         name: '佐藤花子',
         comment: 'デザインがシンプルで使いやすいです。おすすめします！',
         date: '2024/01/20 14:20'
       }
     ]
     ```

   **詳細な実装手順：**

   **3-1. ローカルストレージからレビューを読み込む関数**
   ```javascript
   const loadReviews = () => {
     // localStorage.getItem('reviews') でデータを取得
     const storedReviews = localStorage.getItem('reviews');
     // データがある場合は JSON.parse() でパース
     if (storedReviews) {
       return JSON.parse(storedReviews);
     }
     // データがない場合は初期データを返す
     return [
       {
         id: 1,
         name: '山田太郎',
         comment: 'とても良い商品でした。品質も良く、長く使えそうです。',
         date: '2024/01/15 10:30'
       },
       {
         id: 2,
         name: '佐藤花子',
         comment: 'デザインがシンプルで使いやすいです。おすすめします！',
         date: '2024/01/20 14:20'
       }
     ];
   };
   ```

   **3-2. ローカルストレージにレビューを保存する関数**
   ```javascript
   const saveReviews = (newReviews) => {
     // localStorage.setItem('reviews', JSON.stringify(newReviews)) で保存
     localStorage.setItem('reviews', JSON.stringify(newReviews));
   };
   ```

   **3-3. 新しいレビューを追加する関数**
   ```javascript
   const handleReviewSubmit = (newReview) => {
     // 新しいレビューを既存のレビューリストの先頭に追加
     const updatedReviews = [newReview, ...reviews];
     // setReviews で状態を更新
     setReviews(updatedReviews);
     // saveReviews でローカルストレージに保存
     saveReviews(updatedReviews);
   };
   ```
   
   **重要：この`handleReviewSubmit`関数を`ReviewForm`コンポーネントに`onReviewSubmit`プロップとして渡します。**

   **3-4. useEffect でマウント時にデータを読み込む**
   ```javascript
   useEffect(() => {
     // loadReviews() を呼び出してレビューを読み込む
     const loadedReviews = loadReviews();
     // setReviews で状態を更新
     setReviews(loadedReviews);
   }, []); // 依存配列は空（マウント時のみ実行）
   ```

   **3-5. コンポーネントのJSX構造**
   
   `ReviewApp`コンポーネントのreturn文で、`ReviewForm`と`ReviewList`を使用します：
   ```jsx
   return (
     <div className="review-app">
       <h2 className="review-app-title">商品レビュー</h2>
       <ReviewForm onReviewSubmit={handleReviewSubmit} />
       <ReviewList reviews={reviews} />
     </div>
   );
   ```
   
   **重要なポイント：**
   - `ReviewForm`に`onReviewSubmit={handleReviewSubmit}`を渡すことで、フォーム送信時に`handleReviewSubmit`が呼ばれます
   - `ReviewList`に`reviews={reviews}`を渡すことで、現在のレビューリストが表示されます

   **ヒント：**
   - `useState` と `useEffect` のインポート：`import { useState, useEffect } from 'react';`
   - ローカルストレージの使い方は `legacy.js` を参考にしてください
   - 新しいレビューは配列の先頭に追加（`[newReview, ...reviews]`）
   - CSSクラス名は `review-app`、`review-app-title` を使用

   **使用するCSSクラス（参考）：**
   - `.review-app` - アプリのコンテナ
   - `.review-app-title` - アプリのタイトル

### index.jsx の実装

`react-features/reviews/index.jsx`ファイルを作成し、`ReviewApp`コンポーネントをエクスポートします。

**実装内容：**
```jsx
import ReviewApp from './ReviewApp';

export default ReviewApp;
```

**説明：**
- この`index.jsx`は、レビュー機能のエントリーポイントとして機能します
- 他のファイル（`react-features/main.jsx`など）から`import ReviewApp from './reviews';`のようにインポートする際、自動的にこの`index.jsx`が読み込まれます
- これにより、機能の内部構造を隠蔽し、外部からは`./reviews`というパスだけで機能を利用できるようになります

#### チェックポイント

- [ ] ファイルが正しく作成されたか（`ReviewApp.jsx`と`index.jsx`）
- [ ] `useState` と `useEffect` が正しく使われているか
- [ ] ローカルストレージからデータが読み込まれるか
- [ ] `handleReviewSubmit`関数が正しく実装されているか
- [ ] `ReviewForm`に`onReviewSubmit={handleReviewSubmit}`が渡されているか
- [ ] `ReviewList`に`reviews={reviews}`が渡されているか
- [ ] 新しいレビューが追加されるか
- [ ] ローカルストレージにデータが保存されるか
- [ ] `index.jsx`で`ReviewApp`が正しくエクスポートされているか

---

### ステップ4: エントリーポイントの作成

#### 目標

複数のReactアプリを既存のjQueryページに統合するエントリーポイントを作成します。

#### 作業内容

1. `react-features/main.jsx` ファイルを作成します

2. 以下の要件を満たすコードを実装してください：

   **要件：**
   - `react` と `react-dom/client` から必要な関数をインポート
   - 各機能の`index.jsx`からメインコンポーネントをインポート（現在は`reviews`のみ）
   - 各マウントポイントに対してReactアプリを初期化する関数を作成
   - DOMが読み込まれた後にすべてのReactアプリをマウント

   **詳細な実装手順：**

   **4-1. 必要なインポート**
   ```javascript
   import React from 'react';
   import { createRoot } from 'react-dom/client';
   import ReviewApp from './reviews'; // index.jsxからインポート
   ```

   **4-2. レビューアプリを初期化する関数**
   ```javascript
   function initReviewApp() {
     const rootElement = document.getElementById('review-app-root');
     
     if (!rootElement) {
       console.warn('review-app-root 要素が見つかりません');
       return;
     }
     
     const root = createRoot(rootElement);
     root.render(
       <React.StrictMode>
         <ReviewApp />
       </React.StrictMode>
     );
   }
   ```

   **4-3. すべてのReactアプリを初期化する関数**
   ```javascript
   function initAllReactApps() {
     initReviewApp();
     // 今後、他の機能を追加する場合はここに追加
     // initRecommendationApp();
   }
   ```

   **4-4. 新しい機能を追加する場合のパターン**
   
   新しい機能（例：おすすめ商品機能）を追加する場合：
   ```javascript
   // インポート
   import RecommendationApp from './recommendations'; // index.jsxから
   
   // 初期化関数
   function initRecommendationApp() {
     const rootElement = document.getElementById('recommendation-app-root');
     if (!rootElement) {
       console.warn('recommendation-app-root 要素が見つかりません');
       return;
     }
     const root = createRoot(rootElement);
     root.render(
       <React.StrictMode>
         <RecommendationApp />
       </React.StrictMode>
     );
   }
   
   // initAllReactAppsに追加
   function initAllReactApps() {
     initReviewApp();
     initRecommendationApp(); // 追加
   }
   ```

   **4-5. DOMの読み込み状態を確認**
   ```javascript
   if (document.readyState === 'loading') {
     document.addEventListener('DOMContentLoaded', initAllReactApps);
   } else {
     initAllReactApps();
   }
   ```

   **ヒント：**
   - `createRoot` は `react-dom/client` からインポート
   - 各機能ごとに独立した初期化関数を作成することで、保守性が向上します
   - 要素が存在しない場合は警告を出すだけで、エラーを投げないようにします（他のページでは存在しない可能性があるため）
   - DOMの読み込み状態：`document.readyState === 'loading'`

#### チェックポイント

- [ ] ファイルが正しく作成されたか
- [ ] 必要なインポートが正しいか
- [ ] DOM要素が正しく取得できているか
- [ ] Reactアプリが正しくマウントされるか

---

## 動作確認

すべてのステップが完了したら、動作確認を行いましょう。

### 1. 開発サーバーの起動

```bash
npm run dev
```

### 2. ブラウザで確認

`http://localhost:3000` にアクセスして、以下を確認してください：

- [ ] 商品詳細ページが表示される
- [ ] レビューセクションが表示される
- [ ] 初期データの2件のレビューが表示される
- [ ] レビュー投稿フォームが表示される
- [ ] フォームからレビューを投稿できる
- [ ] 投稿したレビューが一覧に追加される
- [ ] ページをリロードしてもレビューが残っている（ローカルストレージに保存されている）
- [ ] おすすめ商品セクションが表示される（パート2実装後）
- [ ] おすすめ商品が一覧表示される
- [ ] カート追加ボタンが動作する

### 3. デバッグのヒント

問題が発生した場合：

1. **ブラウザの開発者ツールを開く**
   - F12キーまたは右クリック → 「検証」
   - Consoleタブでエラーメッセージを確認
   - ElementsタブでDOM構造を確認
   - Applicationタブ → Local Storage でデータを確認

2. **React Developer Toolsを使用**
   - Chrome拡張機能「React Developer Tools」をインストール
   - ComponentsタブでReactコンポーネントの状態を確認

3. **よくある問題**

   **問題：Reactアプリが表示されない**
   - `review-app-root` 要素が存在するか確認（`legacy/index.html`）
   - コンソールにエラーがないか確認
   - `react-features/main.jsx` が正しく読み込まれているか確認
   - インポートパスが正しいか確認（`./reviews`のように`index.jsx`からインポート）

   **問題：スタイルが適用されない**
   - `review.css` がインポートされているか確認
   - クラス名が正しく設定されているか確認
   - ブラウザのキャッシュをクリア

   **問題：レビューが保存されない**
   - ローカルストレージが有効か確認（プライベートモードなど）
   - `saveReviews` 関数が正しく呼ばれているか確認
   - コンソールでエラーがないか確認

---

## 本番環境への反映

開発が完了したら、本番環境にデプロイする準備をしましょう。

### ステップ1: ビルドの実行

Reactアプリを本番用にビルドします。

```bash
npm run build
```

このコマンドを実行すると、`dist/` ディレクトリに以下のファイルが生成されます：

- `react-app.js` - ビルド済みのReactアプリ（最適化・圧縮済み）
- `react-app.js.map` - ソースマップファイル（デバッグ用）

### ステップ2: 本番用HTMLファイルの準備

開発環境では `legacy/index.html` で `<script type="module" src="/react-features/main.jsx"></script>` を使用していますが、本番環境ではビルド済みのファイルを読み込む必要があります。

#### 方法1: 既存のindex.htmlを本番用に変更（非推奨）

`legacy/index.html` のスクリプトタグを以下のように変更します：

**開発環境用（現在）：**
```html
<script type="module" src="/react-features/main.jsx"></script>
```

**本番環境用：**
```html
<script src="./react-app.js"></script>
```

**注意：** 開発と本番で切り替える場合は、環境変数やビルドスクリプトで自動化することを推奨します。この方法は推奨しません。

#### 方法2: 本番用HTMLファイルをdist/に生成（推奨）

`build-prod.js`スクリプトが、`legacy/index.html`を基に本番用の`dist/index.html`を自動生成します。

**自動化されたビルド（推奨）：**
```bash
npm run build:prod
```

このコマンドは以下を実行します：
1. `vite build` でReactアプリをビルド
2. `legacy/index.html` を `dist/index.html` にコピーし、スクリプトタグを本番用（`./react-app.js`）に変更
3. 静的ファイル（`styles.css`、`legacy.js`）を `dist/` にコピー

**重要なポイント：**
- 開発用の `legacy/index.html` は変更されません（常に `/react-features/main.jsx` を読み込む）
- 本番環境では `dist/index.html` を使用します
- `dist/` ディレクトリに完全な本番環境が生成されます

### ステップ3: ファイル構造の確認

ビルド後、`dist/` ディレクトリに以下のファイルが生成されます：

```
dist/
├── index.html              # 本番用HTML（自動生成）
├── react-app.js           # ビルド済みReactアプリ
├── react-app.js.map       # ソースマップ（オプション）
├── styles.css             # スタイルシート（コピー）
└── legacy.js              # jQueryスクリプト（コピー）
```

**重要：** 
- `dist/` ディレクトリ内のファイルのみを本番環境にデプロイします
- `react-features/` ディレクトリや `node_modules/` は本番環境には不要です
- 開発用の `legacy/index.html` は変更されないため、開発を続けることができます

### ステップ4: デプロイ方法

#### 静的ホスティングサービスを使用する場合

**Netlify、Vercel、GitHub Pages など：**

1. ビルドコマンドを設定：`npm run build`
2. 公開ディレクトリを設定：`dist` または `.`（ルート）
3. ビルド後の処理で `legacy/index.html` を `dist/index.html` にコピーし、スクリプトタグを本番用に変更

**例：Netlify の場合**
- Build command: `npm run build:prod`
- Publish directory: `dist`（distディレクトリを公開）

**例：Vercel の場合**
- Build command: `npm run build:prod`
- Output directory: `dist`

**例：GitHub Pages の場合**
- Build command: `npm run build:prod`
- 公開ディレクトリ: `dist`

#### 従来のWebサーバーに配置する場合

1. **ファイルをサーバーにアップロード**
   - FTP、SFTP、またはサーバーの管理画面を使用
   - `dist/` ディレクトリ内のすべてのファイルをアップロード：
     - `dist/index.html`
     - `dist/react-app.js`
     - `dist/styles.css`
     - `dist/legacy.js`
     - その他の静的ファイル（画像など）

2. **パスの確認**
   - `dist/react-app.js` のパスが正しいか確認
   - サーバーのディレクトリ構造に応じてパスを調整

3. **MIMEタイプの設定**
   - `.js` ファイルが正しく配信されるようにサーバー設定を確認

### ステップ5: 本番環境での動作確認

デプロイ後、以下の点を確認してください：

- [ ] ページが正しく表示される
- [ ] Reactアプリが読み込まれ、レビューセクションが表示される
- [ ] おすすめ商品セクションが表示される（パート2実装後）
- [ ] レビュー投稿機能が動作する
- [ ] ローカルストレージにデータが保存される
- [ ] ブラウザのコンソールにエラーがない
- [ ] モバイルデバイスでも正しく表示される

### トラブルシューティング（本番環境）

**問題：Reactアプリが読み込まれない**

- `dist/react-app.js` のパスが正しいか確認
- ブラウザのコンソールで404エラーが出ていないか確認
- サーバーのMIMEタイプ設定を確認

**問題：スタイルが適用されない**

- CSSファイルのパスが正しいか確認
- ブラウザのキャッシュをクリア
- サーバーの設定でCSSファイルが正しく配信されているか確認

**問題：ビルド後のファイルサイズが大きい**

- `vite.config.js` で最適化設定を確認
- 本番環境ではソースマップファイル（`.map`）は削除しても問題ありません

### ビルドの最適化（オプション）

本番環境でのパフォーマンスを向上させるために、以下の設定を検討できます：

1. **ソースマップの無効化**（本番環境）
   ```javascript
   // vite.config.js
   build: {
     sourcemap: false, // 本番環境では false
   }
   ```

2. **圧縮の有効化**
   - Viteはデフォルトで圧縮を行いますが、追加の最適化が必要な場合は `vite-plugin-compression` などを使用

3. **コード分割**
   - 大きなアプリの場合は、動的インポートを使用してコード分割を検討

---

## 発展課題

基本機能が完成したら、以下の機能追加に挑戦してみましょう。

### 初級

1. **レビューの削除機能を追加**
   - 各レビューに削除ボタンを追加
   - 削除確認ダイアログを表示
   - レビューを削除する関数を実装

2. **レビューの編集機能を追加**
   - 編集ボタンを追加
   - インライン編集を実装
   - 編集内容を保存

3. **文字数制限を追加**
   - コメントの最大文字数を設定（例：500文字）
   - 残り文字数を表示
   - 制限を超えた場合は送信できないようにする

### 中級

1. **評価機能を追加**
   - 星評価（1〜5つ星）を追加
   - 各レビューに評価を表示
   - 平均評価を計算して表示

2. **フィルター機能を追加**
   - 評価でレビューを絞り込み
   - 日付順でソート（新しい順/古い順）
   - フィルターUIを実装

3. **ページネーションを追加**
   - レビューが多い場合にページ分割
   - ページ番号を表示
   - 前へ/次へボタンを実装

### 上級

1. **API連携**
   - バックエンドAPIと連携
   - レビューの取得・投稿をAPI経由で実装
   - エラーハンドリングを実装

2. **リアルタイム更新**
   - WebSocketやServer-Sent Eventsを使用
   - 他のユーザーのレビューをリアルタイムで表示

3. **画像アップロード機能**
   - レビューに画像を添付
   - 画像のプレビュー機能
   - 画像のアップロード処理

4. **パフォーマンス最適化**
   - 仮想スクロールの実装
   - `useMemo`や`useCallback`の活用
   - コード分割の実装

---

## まとめ

このハンズオンでは、以下のことを体験しました：

1. ✅ Reactコンポーネントの作成方法
2. ✅ 既存のjQueryページへのReact統合方法
3. ✅ レガシーコードとReact機能を分離するフォルダ構成
4. ✅ 複数のReact機能をフォルダ分けで管理する方法
5. ✅ 各機能に`index.jsx`エントリーポイントを作成する方法
6. ✅ 複数のマウントポイントを管理する方法
7. ✅ ローカルストレージを使ったデータ永続化
8. ✅ `useState`と`useEffect`の使い方
9. ✅ 既存のjQuery機能とReact機能の連携方法
10. ✅ `shared/`フォルダを使った共通コンポーネントの管理

### 次のステップ

- より複雑なReactアプリケーションの開発
- 状態管理ライブラリ（Redux、Zustandなど）の導入
- テストの追加（Jest、React Testing Library）
- TypeScriptへの移行

### 参考資料

- [React公式ドキュメント](https://react.dev/)
- [Vite公式ドキュメント](https://vitejs.dev/)
- [ReactとjQueryの共存](https://react.dev/learn/add-react-to-an-existing-project)

---

## トラブルシューティング

### Q: `npm install`でエラーが出る

**A:** Node.jsのバージョンを確認してください。Node.js 18以上を推奨します。

### Q: 開発サーバーが起動しない

**A:** ポート3000が既に使用されている可能性があります。`vite.config.js`でポート番号を変更してください。

### Q: Reactアプリが表示されない

**A:** ブラウザのコンソールを確認してください。エラーメッセージが表示されている可能性があります。また、以下の点を確認してください：
- `react-features/main.jsx`が正しく作成されているか
- インポートパスが正しいか（`./reviews`のように`index.jsx`からインポート）
- `legacy/index.html`に`review-app-root`要素が存在するか確認
- Viteの設定で`react-features/main.jsx`が正しく指定されているか

### Q: スタイルが適用されない

**A:** CSSファイルが正しくインポートされているか確認してください。また、ブラウザのキャッシュをクリアしてみてください。

### Q: レビューが保存されない

**A:** ローカルストレージが有効か確認してください（プライベートモードなどでは無効な場合があります）。また、`saveReviews`関数が正しく実装されているか確認してください。

---

**ハンズオンお疲れ様でした！**
