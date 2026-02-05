import { useState } from "react"

export default function ProductCard({ product, onAddToCard }) {
  const [showMessage, setShowMessage] = useState(false);

  const handleAddToCart = () => {
    onAddToCard(product);

    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  }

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
}
