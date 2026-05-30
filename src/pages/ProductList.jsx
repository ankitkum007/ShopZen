import React from "react";
import "../styles/ProductList.css";
import noImage from "../assets/ecommerce-bg.png";

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.product_Id} className="product-card">
          <img
          className="noImage"
            src={product.images?.[0] || noImage}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = noImage;
            }}
          />

          <h3>{product.name}</h3>
          <p>${product.price}</p>

          <button onClick={() => onAddToCart(product.product_Id)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;