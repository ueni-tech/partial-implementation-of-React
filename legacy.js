/**
 * 既存のjQueryベースの機能
 * カート追加機能の実装例
 */

$(document).ready(function() {
    // カートに追加ボタンのイベントハンドラ
    $('#add-to-cart').on('click', function() {
        const productName = $('#product-name').text();
        const productPrice = $('#product-price').text();
        const quantity = $('#quantity').val();
        
        // カートに追加する処理（ここではモック）
        addToCart(productName, productPrice, quantity);
    });

    /**
     * カートに商品を追加する関数
     * @param {string} name - 商品名
     * @param {string} price - 商品価格
     * @param {string} quantity - 数量
     */
    function addToCart(name, price, quantity) {
        // 実際の実装では、ここでサーバーにリクエストを送信
        // 今回はモックとして、ローカルストレージに保存
        
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        
        const item = {
            id: Date.now(),
            name: name,
            price: price,
            quantity: parseInt(quantity),
            addedAt: new Date().toISOString()
        };
        
        cart.push(item);
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // 成功メッセージを表示
        showCartMessage('カートに追加しました！', 'success');
        
        // 3秒後にメッセージを非表示
        setTimeout(function() {
            hideCartMessage();
        }, 3000);
    }

    /**
     * カートメッセージを表示する関数
     * @param {string} message - 表示するメッセージ
     * @param {string} type - メッセージタイプ（success/error）
     */
    function showCartMessage(message, type) {
        const $message = $('#cart-message');
        $message
            .removeClass('success error')
            .addClass(type)
            .text(message)
            .fadeIn();
    }

    /**
     * カートメッセージを非表示にする関数
     */
    function hideCartMessage() {
        $('#cart-message').fadeOut();
    }

    // ページ読み込み時にカートのアイテム数を表示（オプション）
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        // カートアイコンなどがあれば、ここで更新
        console.log('カート内のアイテム数:', cart.length);
    }

    // 初期化時にカート数を更新
    updateCartCount();
});
