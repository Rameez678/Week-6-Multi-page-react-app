// src/pages/CartPage.jsx
import { useCart } from "../context/CartContext.jsx";

export default function CartPage() {
  const { items, removeFromCart, clearCart } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <section className="container narrow">
        <h2>Your cart</h2>
        <p>Your cart is currently empty.</p>
      </section>
    );
  }

  return (
    <section className="container narrow">
      <h2>Your cart</h2>

      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p>
                {item.quantity} × £{item.price.toFixed(2)}
              </p>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <p>
          <strong>Total:</strong> £{total.toFixed(2)}
        </p>
        <button className="btn btn-primary" onClick={clearCart}>
          Checkout (demo)
        </button>
      </div>
    </section>
  );
}
