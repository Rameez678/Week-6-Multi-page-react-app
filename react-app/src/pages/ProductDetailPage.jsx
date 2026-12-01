// src/pages/ProductDetailPage.jsx
// This page shows details for ONE product.
// The URL looks like /products/3 — React Router puts "3" in the "id" param.
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProduct } from "../api/products.js";
import Spinner from "../components/Spinner.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetailPage() {
  // useParams reads the :id part from the URL
  const { id } = useParams();

  // Pull addToCart out of our CartContext
  const { addToCart } = useCart();

  // Track whether the product has just been added so we can show feedback
  const [added, setAdded] = useState(false);

  const [status, setStatus] = useState("idle");
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  // Fetch the product whenever the id in the URL changes
  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      setStatus("loading");
      setError(null);

      try {
        const data = await fetchProduct(id);
        if (!cancelled) {
          setProduct(data);
          setStatus("success");
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError(err.message || "Failed to load product");
          setStatus("error");
        }
      }
    }

    loadProduct();

    // Cleanup: if the user navigates away before the fetch finishes, ignore the result
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Handler: add this product to the cart and show a brief "Added!" message
  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
    // Reset the message after 2 seconds
    setTimeout(() => setAdded(false), 2000);
  }

  if (status === "loading") return <Spinner />;

  if (status === "error")
    return (
      <section className="container">
        <div className="error-box">
          <p>⚠️ {error}</p>
          <Link to="/products" className="btn btn-outline">
            Back to collection
          </Link>
        </div>
      </section>
    );

  if (!product) return null;

  const { title, image, price, description, category } = product;

  return (
    <section className="container detail-layout">
      <div className="detail-image-wrapper">
        <img src={image} alt={title} className="detail-image" />
      </div>

      <div className="detail-body">
        <p className="eyebrow">{category}</p>
        <h2>{title}</h2>
        <p className="detail-price">£{price.toFixed(2)}</p>
        <p className="detail-description">{description}</p>

        <div className="detail-actions">
          {/* When clicked, the product is added to CartContext */}
          <button className="btn btn-primary" onClick={handleAddToCart}>
            {added ? "Added to cart ✓" : "Add to cart"}
          </button>
          <Link to="/products" className="btn btn-ghost">
            Back to collection
          </Link>
        </div>
      </div>
    </section>
  );
}
