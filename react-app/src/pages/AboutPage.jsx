// src/pages/AboutPage.jsx
// A simple info page — no data fetching needed here, just static JSX.
export default function AboutPage() {
  return (
    <section className="container narrow">
      <h2>About this project</h2>
      <p>
        This app is the Week 6 assignment for{" "}
        <strong>React Fundamentals – React Revolution</strong>. It is a
        multi-page React app that uses routing and live data from a RESTful API.
      </p>

      <h3>What this app demonstrates</h3>
      <ul>
        <li>
          <strong>Multi-page routing</strong> — React Router v6 with a shared{" "}
          <code>Layout</code> (navbar + footer) wrapping every page via{" "}
          <code>&lt;Outlet /&gt;</code>
        </li>
        <li>
          <strong>Dynamic routes</strong> — the URL <code>/products/:id</code>{" "}
          changes with each product; <code>useParams()</code> reads the{" "}
          <code>id</code> so we can fetch just that one item
        </li>
        <li>
          <strong>Data fetching from a REST API</strong> —{" "}
          <code>fetch()</code> calls <code>fakestoreapi.com</code> inside a{" "}
          <code>useEffect</code> hook; we track <em>loading</em>,{" "}
          <em>success</em>, and <em>error</em> states
        </li>
        <li>
          <strong>Rendering a list</strong> — the products array is mapped to{" "}
          <code>&lt;ProductCard /&gt;</code> components (same idea as{" "}
          <code>FlatList</code> in React Native)
        </li>
        <li>
          <strong>State &amp; events</strong> — the search input uses{" "}
          <code>useState</code> to filter the list in real time
        </li>
        <li>
          <strong>Passing props between components</strong> — the product
          object is passed as a prop from the page down to each card
        </li>
        <li>
          <strong>Context (shared state)</strong> —{" "}
          <code>CartContext</code> lets any component read or update the cart
          without prop-drilling
        </li>
        <li>
          <strong>Responsive layout</strong> — CSS Grid + Flexbox; breakpoints
          switch from 1 → 2 → 3 column product grid
        </li>
      </ul>

      <h3>React Native connection</h3>
      <p>
        The same ideas carry straight over to React Native — you would swap:
      </p>
      <ul>
        <li>
          <code>&lt;div&gt;</code> → <code>&lt;View&gt;</code>
        </li>
        <li>
          <code>&lt;p&gt;</code> / <code>&lt;h2&gt;</code> →{" "}
          <code>&lt;Text&gt;</code>
        </li>
        <li>
          <code>&lt;img&gt;</code> → <code>&lt;Image&gt;</code>
        </li>
        <li>
          product grid (<code>.map</code>) → <code>&lt;FlatList&gt;</code>
        </li>
        <li>
          React Router → Expo Router or React Navigation
        </li>
      </ul>
    </section>
  );
}
