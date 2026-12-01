// src/pages/HomePage.jsx
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <p className="eyebrow">Week 6 Project</p>
          <h2>React Routing + Data Fetching</h2>
          <p className="hero-text">
            This mini app demonstrates client-side routing, dynamic routes, and
            data fetching from a RESTful API. Explore the collection and inspect
            items on their own detail pages.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              Browse collection
            </Link>
            <Link to="/about" className="btn btn-ghost">
              How it works
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <p>Key concepts</p>
          <ul>
            <li>React Router v6 – multi-page UX</li>
            <li>Dynamic routes with URL params</li>
            <li>Fetching &amp; rendering API data</li>
            <li>Component-based layout &amp; props</li>
            <li>Shared state with Context</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
