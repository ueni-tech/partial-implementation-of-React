# おすすめ商品機能 実装ハンズオン手順書

## 目次

1. [概要](#概要)
2. [前提条件](#前提条件)
3. [実装ステップ](#実装ステップ)
   - [ステップ1: スタイルファイルの作成](#ステップ1-スタイルファイルの作成)
   - [ステップ2: 商品カードコンポーネントの作成](#ステップ2-商品カードコンポーネントの作成)
   - [ステップ3: おすすめ商品一覧コンポーネントの作成](#ステップ3-おすすめ商品一覧コンポーネントの作成)
   - [ステップ4: メインコンポーネントの更新](#ステップ4-メインコンポーネントの更新)
4. [動作確認](#動作確認)
5. [発展課題](#発展課題)

---

## 概要

### 目的

このハンズオンでは、既存のjQueryベースのECサイトに、Reactで「おすすめ商品機能」を追加します。

**重要：この手順書は、レビュー機能（パート1）が完成していることを前提としています。**

### 実装する機能

- おすすめ商品一覧の表示
- 商品カードの表示（画像、商品名、価格、説明）
- カート追加機能との連携（既存のjQuery機能を利用）

### フォルダ構造

```
react-features/
├── recommendations/           # おすすめ商品機能
│   ├── index.jsx             # 機能のエントリーポイント（作成済み）
│   ├── RecommendationApp.jsx # メインコンポーネント（更新予定）
│   ├── RecommendationList.jsx # 商品一覧（新規作成）
│   ├── ProductCard.jsx       # 商品カード（新規作成）
│   └── styles/
│       └── recommendation.css # スタイル（新規作成）
└── main.jsx                  # エントリーポイント（更新済み）
```

---

## 前提条件

### 完了していること

- [ ] レビュー機能（パート1）が完成している
- [ ] `npm install` が完了している
- [ ] 開発サーバー（`npm run dev`）が起動できる

### 確認ポイント

1. `legacy/index.html` に `<div id="recommendation-app-root"></div>` が存在する
2. `react-features/main.jsx` に `initRecommendationApp()` 関数が追加されている
3. `react-features/recommendations/index.jsx` が存在する

---

## 実装ステップ

### ステップ1: スタイルファイルの作成

#### 目標

おすすめ商品機能用のCSSスタイルを作成します。

#### 作業内容

1. `react-features/recommendations/styles/` フォルダを作成します
2. `react-features/recommendations/styles/recommendation.css` ファイルを作成します

3. 以下のスタイルを実装してください：

```css
/* おすすめ商品機能のスタイル */

.recommendation-app {
    background: white;
    padding: 40px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    margin-top: 40px;
}

.recommendation-app-title {
    font-size: 1.8rem;
    color: #2c3e50;
    margin-bottom: 30px;
    padding-bottom: 15px;
    border-bottom: 2px solid #e74c3c;
}

/* おすすめ商品一覧 */
.recommendation-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 24px;
}

.recommendation-list-empty {
    text-align: center;
    padding: 40px;
    color: #999;
    background-color: #f8f9fa;
    border-radius: 8px;
    grid-column: 1 / -1;
}

/* 商品カード */
.product-card {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}

.product-card-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    background-color: #f5f5f5;
}

.product-card-content {
    padding: 16px;
}

.product-card-name {
    font-size: 1.1rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 8px;
    /* テキストが長い場合は省略 */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.product-card-price {
    font-size: 1.2rem;
    color: #e74c3c;
    font-weight: bold;
    margin-bottom: 8px;
}

.product-card-description {
    font-size: 0.9rem;
    color: #666;
    line-height: 1.5;
    margin-bottom: 16px;
    /* 2行で省略 */
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.product-card-button {
    width: 100%;
    padding: 10px 16px;
    background-color: #3498db;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 0.95rem;
    cursor: pointer;
    transition: background-color 0.3s;
}

.product-card-button:hover {
    background-color: #2980b9;
}

.product-card-button:disabled {
    background-color: #bdc3c7;
    cursor: not-allowed;
}

/* カート追加成功メッセージ */
.product-card-message {
    margin-top: 8px;
    padding: 8px;
    border-radius: 4px;
    font-size: 0.85rem;
    text-align: center;
}

.product-card-message.success {
    background-color: #d4edda;
    color: #155724;
}

.product-card-message.error {
    background-color: #f8d7da;
    color: #721c24;
}

/* レスポンシブ */
@media (max-width: 768px) {
    .recommendation-app {
        padding: 20px;
    }

    .recommendation-list {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 16px;
    }

    .product-card-image {
        height: 150px;
    }
}

@media (max-width: 480px) {
    .recommendation-list {
        grid-template-columns: 1fr;
    }
}
```

#### チェックポイント

- [ ] `styles/` フォルダが作成されたか
- [ ] `recommendation.css` ファイルが作成されたか
- [ ] すべてのスタイルが正しく記述されているか

---

### ステップ2: 商品カードコンポーネントの作成

#### 目標

個々の商品を表示するカードコンポーネントを作成します。

#### 作業内容

1. `react-features/recommendations/ProductCard.jsx` ファイルを作成します

2. 以下の要件を満たすコンポーネントを実装してください：

   **要件：**
   - コンポーネント名は `ProductCard`
   - `product` というpropsを受け取る（オブジェクト）
   - `onAddToCart` というpropsを受け取る（関数）
   - 商品情報を表示：
     - 商品画像（`product.image`）
     - 商品名（`product.name`）
     - 価格（`product.price`）
     - 説明（`product.description`）
   - 「カートに追加」ボタンを表示
   - ボタンクリック時に `onAddToCart(product)` を呼び出す
   - `useState` を使って、追加成功メッセージの表示状態を管理

   **詳細な実装手順：**

   **2-1. インポートと状態管理**
   ```jsx
   import { useState } from 'react';

   function ProductCard({ product, onAddToCart }) {
     const [showMessage, setShowMessage] = useState(false);
     
     // ...
   }
   ```

   **2-2. カート追加ハンドラー**
   ```jsx
   const handleAddToCart = () => {
     // 親コンポーネントに通知
     onAddToCart(product);
     
     // 成功メッセージを表示
     setShowMessage(true);
     
     // 2秒後にメッセージを非表示
     setTimeout(() => {
       setShowMessage(false);
     }, 2000);
   };
   ```

   **2-3. JSX構造**
   ```jsx
   return (
     <div className="product-card">
       <img 
         src={product.image} 
         alt={product.name}
         className="product-card-image"
       />
       <div className="product-card-content">
         <h3 className="product-card-name">{product.name}</h3>
         <p className="product-card-price">{product.price}</p>
         <p className="product-card-description">{product.description}</p>
         <button 
           className="product-card-button"
           onClick={handleAddToCart}
         >
           カートに追加
         </button>
         {showMessage && (
           <div className="product-card-message success">
             カートに追加しました！
           </div>
         )}
       </div>
     </div>
   );
   ```

   **ヒント：**
   - `useState` のインポート：`import { useState } from 'react';`
   - `setTimeout` で一定時間後にメッセージを非表示にする
   - 画像の `alt` 属性には商品名を設定
   - ボタンの `onClick` に `handleAddToCart` を設定

   **使用するCSSクラス（参考）：**
   - `.product-card` - カードのコンテナ
   - `.product-card-image` - 商品画像
   - `.product-card-content` - カードの内容部分
   - `.product-card-name` - 商品名
   - `.product-card-price` - 価格
   - `.product-card-description` - 説明
   - `.product-card-button` - カートに追加ボタン
   - `.product-card-message` - メッセージ表示
   - `.success` - 成功メッセージのスタイル

#### チェックポイント

- [ ] ファイルが正しく作成されたか
- [ ] コンポーネントが正しくエクスポートされているか
- [ ] propsが正しく受け取れているか
- [ ] 商品情報が正しく表示されるか
- [ ] ボタンクリック時に `onAddToCart` が呼び出されるか
- [ ] 成功メッセージが表示・非表示になるか

---

### ステップ3: おすすめ商品一覧コンポーネントの作成

#### 目標

商品カードを一覧表示するコンポーネントを作成します。

#### 作業内容

1. `react-features/recommendations/RecommendationList.jsx` ファイルを作成します

2. 以下の要件を満たすコンポーネントを実装してください：

   **要件：**
   - コンポーネント名は `RecommendationList`
   - `products` というpropsを受け取る（配列）
   - `onAddToCart` というpropsを受け取る（関数）
   - 商品がない場合は「おすすめ商品がありません。」というメッセージを表示
   - 商品がある場合は、`ProductCard` コンポーネントを使って一覧表示
   - `map` メソッドを使って商品をリスト表示
   - 各商品カードに一意の `key` を設定（`product.id` を使用）

   **詳細な実装手順：**

   **3-1. インポート**
   ```jsx
   import ProductCard from './ProductCard';
   ```

   **3-2. コンポーネント構造**
   ```jsx
   function RecommendationList({ products, onAddToCart }) {
     // 商品がない場合
     if (products.length === 0) {
       return (
         <div className="recommendation-list-empty">
           おすすめ商品がありません。
         </div>
       );
     }

     // 商品がある場合
     return (
       <div className="recommendation-list">
         {products.map((product) => (
           <ProductCard
             key={product.id}
             product={product}
             onAddToCart={onAddToCart}
           />
         ))}
       </div>
     );
   }

   export default RecommendationList;
   ```

   **ヒント：**
   - `ProductCard` をインポートして使用
   - `map` メソッドで配列をループ処理
   - 各 `ProductCard` に `key` 属性を設定
   - `onAddToCart` を各カードに渡す

   **使用するCSSクラス（参考）：**
   - `.recommendation-list` - 一覧のコンテナ（グリッドレイアウト）
   - `.recommendation-list-empty` - 商品がない場合のメッセージ

#### チェックポイント

- [ ] ファイルが正しく作成されたか
- [ ] `ProductCard` が正しくインポートされているか
- [ ] 商品がない場合のメッセージが表示されるか
- [ ] 商品がある場合に一覧が表示されるか
- [ ] 各カードに `key` が設定されているか

---

### ステップ4: メインコンポーネントの更新

#### 目標

おすすめ商品機能全体を管理するメインコンポーネントを完成させます。

#### 作業内容

1. `react-features/recommendations/RecommendationApp.jsx` ファイルを更新します

2. 以下の要件を満たすコンポーネントを実装してください：

   **要件：**
   - コンポーネント名は `RecommendationApp`（既存）
   - `useState` でおすすめ商品リストを管理
   - 初期データとして、以下の商品を設定：
     ```javascript
     [
       {
         id: 101,
         name: 'ワイヤレスイヤホン',
         price: '¥4,980',
         description: '高音質で長時間使用可能。ノイズキャンセリング機能付き。',
         image: 'https://placehold.jp/250x180.png?text=イヤホン'
       },
       {
         id: 102,
         name: 'スマートウォッチ',
         price: '¥12,800',
         description: '健康管理から通知確認まで。防水仕様で日常使いに最適。',
         image: 'https://placehold.jp/250x180.png?text=スマートウォッチ'
       },
       {
         id: 103,
         name: 'モバイルバッテリー',
         price: '¥2,980',
         description: '大容量10000mAh。スマホを3回以上フル充電可能。',
         image: 'https://placehold.jp/250x180.png?text=バッテリー'
       },
       {
         id: 104,
         name: 'Bluetoothスピーカー',
         price: '¥6,500',
         description: '360度サラウンド音響。アウトドアでも使える防水設計。',
         image: 'https://placehold.jp/250x180.png?text=スピーカー'
       }
     ]
     ```
   - カート追加機能を実装（ローカルストレージに保存）
   - 既存のjQuery機能との連携

   **詳細な実装手順：**

   **4-1. インポート**
   ```jsx
   import { useState } from 'react';
   import RecommendationList from './RecommendationList';
   import './styles/recommendation.css';
   ```

   **4-2. 初期データの定義**
   コンポーネントの外側または内側で初期データを定義します：
   ```jsx
   const initialProducts = [
     {
       id: 101,
       name: 'ワイヤレスイヤホン',
       price: '¥4,980',
       description: '高音質で長時間使用可能。ノイズキャンセリング機能付き。',
       image: 'https://placehold.jp/250x180.png?text=イヤホン'
     },
     {
       id: 102,
       name: 'スマートウォッチ',
       price: '¥12,800',
       description: '健康管理から通知確認まで。防水仕様で日常使いに最適。',
       image: 'https://placehold.jp/250x180.png?text=スマートウォッチ'
     },
     {
       id: 103,
       name: 'モバイルバッテリー',
       price: '¥2,980',
       description: '大容量10000mAh。スマホを3回以上フル充電可能。',
       image: 'https://placehold.jp/250x180.png?text=バッテリー'
     },
     {
       id: 104,
       name: 'Bluetoothスピーカー',
       price: '¥6,500',
       description: '360度サラウンド音響。アウトドアでも使える防水設計。',
       image: 'https://placehold.jp/250x180.png?text=スピーカー'
     }
   ];
   ```

   **4-3. 状態管理**
   ```jsx
   function RecommendationApp() {
     const [products] = useState(initialProducts);
     
     // ...
   }
   ```

   **4-4. カート追加関数の実装**
   
   この関数は、既存のjQuery機能（`legacy.js`）と同様に、ローカルストレージにカートデータを保存します：
   
   ```jsx
   const handleAddToCart = (product) => {
     // 既存のカートデータを取得
     let cart = JSON.parse(localStorage.getItem('cart') || '[]');
     
     // 新しいアイテムを作成
     const item = {
       id: Date.now(),
       name: product.name,
       price: product.price,
       quantity: 1,
       addedAt: new Date().toISOString()
     };
     
     // カートに追加
     cart.push(item);
     
     // ローカルストレージに保存
     localStorage.setItem('cart', JSON.stringify(cart));
     
     // コンソールに確認ログを出力（開発時のみ）
     console.log('カートに追加:', product.name);
   };
   ```

   **4-5. JSX構造**
   ```jsx
   return (
     <div className="recommendation-app">
       <h2 className="recommendation-app-title">おすすめ商品</h2>
       <RecommendationList 
         products={products} 
         onAddToCart={handleAddToCart}
       />
     </div>
   );
   ```

   **4-6. 完成形のコード**
   ```jsx
   import { useState } from 'react';
   import RecommendationList from './RecommendationList';
   import './styles/recommendation.css';

   const initialProducts = [
     {
       id: 101,
       name: 'ワイヤレスイヤホン',
       price: '¥4,980',
       description: '高音質で長時間使用可能。ノイズキャンセリング機能付き。',
       image: 'https://placehold.jp/250x180.png?text=イヤホン'
     },
     {
       id: 102,
       name: 'スマートウォッチ',
       price: '¥12,800',
       description: '健康管理から通知確認まで。防水仕様で日常使いに最適。',
       image: 'https://placehold.jp/250x180.png?text=スマートウォッチ'
     },
     {
       id: 103,
       name: 'モバイルバッテリー',
       price: '¥2,980',
       description: '大容量10000mAh。スマホを3回以上フル充電可能。',
       image: 'https://placehold.jp/250x180.png?text=バッテリー'
     },
     {
       id: 104,
       name: 'Bluetoothスピーカー',
       price: '¥6,500',
       description: '360度サラウンド音響。アウトドアでも使える防水設計。',
       image: 'https://placehold.jp/250x180.png?text=スピーカー'
     }
   ];

   export default function RecommendationApp() {
     const [products] = useState(initialProducts);

     const handleAddToCart = (product) => {
       let cart = JSON.parse(localStorage.getItem('cart') || '[]');
       
       const item = {
         id: Date.now(),
         name: product.name,
         price: product.price,
         quantity: 1,
         addedAt: new Date().toISOString()
       };
       
       cart.push(item);
       localStorage.setItem('cart', JSON.stringify(cart));
       
       console.log('カートに追加:', product.name);
     };

     return (
       <div className="recommendation-app">
         <h2 className="recommendation-app-title">おすすめ商品</h2>
         <RecommendationList 
           products={products} 
           onAddToCart={handleAddToCart}
         />
       </div>
     );
   }
   ```

   **ヒント：**
   - `useState` のインポート：`import { useState } from 'react';`
   - `RecommendationList` コンポーネントをインポート
   - CSSファイルをインポート：`import './styles/recommendation.css';`
   - ローカルストレージの使い方は `legacy/legacy.js` を参考にしてください
   - `JSON.parse` と `JSON.stringify` を使ってオブジェクトを変換

   **使用するCSSクラス（参考）：**
   - `.recommendation-app` - アプリのコンテナ
   - `.recommendation-app-title` - アプリのタイトル

#### チェックポイント

- [ ] ファイルが正しく更新されたか
- [ ] 必要なインポートがすべて含まれているか
- [ ] 初期データが正しく設定されているか
- [ ] `handleAddToCart` 関数が正しく実装されているか
- [ ] `RecommendationList` に正しくpropsが渡されているか
- [ ] CSSが正しく読み込まれているか

---

## 動作確認

すべてのステップが完了したら、動作確認を行いましょう。

### 1. 開発サーバーの起動

```bash
npm run dev
```

### 2. ブラウザで確認

`http://localhost:3000` にアクセスして、以下を確認してください：

- [ ] おすすめ商品セクションが表示される
- [ ] 4つの商品カードがグリッド表示される
- [ ] 各カードに商品画像、商品名、価格、説明が表示される
- [ ] 「カートに追加」ボタンが表示される
- [ ] ボタンをクリックすると「カートに追加しました！」メッセージが表示される
- [ ] メッセージが2秒後に消える
- [ ] レスポンシブデザインが正しく動作する（ブラウザ幅を変更して確認）

### 3. ローカルストレージの確認

1. ブラウザの開発者ツールを開く（F12キー）
2. Application タブを選択
3. Local Storage → `http://localhost:3000` を選択
4. `cart` キーに商品データが保存されているか確認

### 4. デバッグのヒント

**問題：おすすめ商品が表示されない**

- `recommendation-app-root` 要素が存在するか確認（`legacy/index.html`）
- コンソールにエラーがないか確認
- `react-features/main.jsx` で `initRecommendationApp()` が呼ばれているか確認
- インポートパスが正しいか確認

**問題：スタイルが適用されない**

- `recommendation.css` がインポートされているか確認
- クラス名が正しく設定されているか確認
- ブラウザのキャッシュをクリア（Ctrl+Shift+R）

**問題：カートに追加されない**

- `handleAddToCart` 関数が正しく実装されているか確認
- `onAddToCart` propが `ProductCard` に渡されているか確認
- コンソールにエラーがないか確認
- ローカルストレージが有効か確認

**問題：グリッドレイアウトが崩れる**

- CSSの `grid-template-columns` が正しく設定されているか確認
- 親要素に適切な幅が設定されているか確認

---

## 発展課題

基本機能が完成したら、以下の機能追加に挑戦してみましょう。

### 初級

1. **商品詳細へのリンクを追加**
   - 商品カードをクリックすると詳細ページに遷移
   - `onClick` ハンドラーを追加

2. **お気に入り機能を追加**
   - ハートアイコンを追加
   - クリックでお気に入りに追加/削除
   - ローカルストレージに保存

3. **在庫状況の表示**
   - 在庫数を商品データに追加
   - 在庫切れの場合はボタンを無効化
   - 「残りわずか」の表示

### 中級

1. **カテゴリフィルター機能**
   - 商品にカテゴリを追加
   - カテゴリで絞り込みできるUI
   - フィルター状態を管理

2. **ソート機能**
   - 価格順（安い順/高い順）
   - 新着順
   - 人気順

3. **APIからデータを取得**
   - `useEffect` でAPIからデータをフェッチ
   - ローディング状態の表示
   - エラーハンドリング

### 上級

1. **無限スクロール**
   - スクロールで追加の商品を読み込み
   - `IntersectionObserver` の使用
   - ページネーションとの統合

2. **商品比較機能**
   - 複数の商品を選択して比較
   - 比較テーブルの表示
   - 状態管理の実装

3. **パーソナライズ推薦**
   - 閲覧履歴に基づいた推薦
   - 機械学習モデルとの連携
   - A/Bテストの実装

---

## まとめ

このハンズオンでは、以下のことを体験しました：

1. ✅ 商品カードコンポーネントの作成
2. ✅ リストコンポーネントでのデータ表示
3. ✅ CSSグリッドを使ったレスポンシブレイアウト
4. ✅ 親子コンポーネント間でのイベント伝達
5. ✅ 既存のjQuery機能（カート）との連携
6. ✅ ローカルストレージを使ったデータ保存
7. ✅ 条件付きレンダリング（メッセージ表示）
8. ✅ `setTimeout` を使った非同期処理

### レビュー機能との比較

| 項目 | レビュー機能 | おすすめ商品機能 |
|------|------------|----------------|
| データ保存 | ローカルストレージ（レビュー） | ローカルストレージ（カート） |
| ユーザー入力 | フォーム（名前、コメント） | ボタンクリック |
| 状態管理 | レビューリストの追加・更新 | 商品リスト（固定）、メッセージ表示 |
| レイアウト | リスト（縦並び） | グリッド（タイル状） |
| 連携 | 単独機能 | 既存jQuery機能と連携 |

### 次のステップ

- カスタムフックの作成（`useCart` など）
- Context APIを使った状態管理
- TypeScriptへの移行
- ユニットテストの追加
- E2Eテストの追加

---

## トラブルシューティング

### Q: 商品画像が表示されない

**A:** 画像URLが正しいか確認してください。プレースホルダー画像（`placehold.jp`）を使用している場合、インターネット接続が必要です。

### Q: グリッドが1列になってしまう

**A:** コンテナの幅が十分か確認してください。また、`minmax(250px, 1fr)` の値を調整することで、列数を変更できます。

### Q: カートに追加されているか確認できない

**A:** ブラウザの開発者ツール → Application → Local Storage で確認できます。また、`console.log` でデバッグ出力を確認してください。

### Q: TypeScriptエラーが出る

**A:** このハンズオンはJavaScriptで実装しています。TypeScriptを使用している場合は、適切な型定義を追加してください。

---

**ハンズオンお疲れ様でした！**

これでレビュー機能とおすすめ商品機能の両方が完成しました。これらの機能を参考に、さらに多くのReact機能を既存のjQueryサイトに追加してみてください。
