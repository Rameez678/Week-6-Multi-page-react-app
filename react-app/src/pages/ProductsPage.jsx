// src/pages/ProductsPage.jsx
import { useEffect, useState } from "react";
import { fetchProducts } from "../api/products.js";
import ProductCard from "../components/ProductCard.jsx";
import Spinner from "../components/Spinner.jsx";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatus("loading");
      setError(null);

      try {
        const data = await fetchProducts();
        if (!cancelled) {
          setProducts(data);
          setStatus("success");
        }
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError(err.message || "Something went wrong");
          setStatus("error");
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="container">
      <header className="page-header">
        <div>
          <h2>Shoe Galaxy Collection</h2>
          <p>
            Data fetched live from a RESTful API. Type to filter by product
            name.
          </p>
        </div>
        <div className="search-wrapper">
          <input
            type="text"
            value={search}
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      {status === "loading" && <Spinner />}

      {status === "error" && (
        <div className="error-box">
          <p>⚠️ {error}</p>
          <button
            className="btn btn-outline"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
        </div>
      )}

      {status === "success" && (
        <>
          {filteredProducts.length === 0 ? (
            <p>No products match your search.</p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
