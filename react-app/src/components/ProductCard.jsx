// src/components/ProductCard.jsx
// ProductCard is a reusable component — it receives one "product" as a prop
// and renders a card with an image, title, price, and two action buttons.
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { id, title, image, price } = product;
  const { addToCart } = useCart();

  // Local state just for the brief "Added!" feedback on this card
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article className="product-card">
      {/* Clicking the image goes to the dynamic detail route /products/:id */}
      <Link to={`/products/${id}`} className="product-image-wrapper">
        <img src={image} alt={title} className="product-image" />
      </Link>
      <div className="product-body">
        <h3 className="product-title">{title}</h3>
        <p className="product-price">£{price.toFixed(2)}</p>
        <div className="card-actions">
          <Link to={`/products/${id}`} className="btn btn-outline">
            View details
          </Link>
          <button className="btn btn-primary" onClick={handleAddToCart}>
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
