// src/components/Navbar.jsx
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const getActiveClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <header className="app-header">
      <div className="container nav-container">
        {/* Logo now clickable, goes to home */}
        <Link to="/" className="logo">
          Shoe Galaxy
        </Link>

        <nav className="nav">
          <NavLink to="/" className={getActiveClass} end>
            Home
          </NavLink>
          <NavLink to="/products" className={getActiveClass}>
            Collection
          </NavLink>
          <NavLink to="/about" className={getActiveClass}>
            About
          </NavLink>
          <NavLink to="/cart" className={getActiveClass}>
            Cart {itemCount > 0 && <span>({itemCount})</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
