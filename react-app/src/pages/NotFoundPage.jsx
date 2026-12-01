// src/pages/NotFoundPage.jsx
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="container narrow center">
      <h2>Page not found</h2>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn btn-primary">
        Go home
      </Link>
    </section>
  );
}
