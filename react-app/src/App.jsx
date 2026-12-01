// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import CartPage from "./pages/CartPage.jsx"; 


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* index route = "/" */}
        <Route index element={<HomePage />} />
        {/* "/products" */}
        <Route path="products" element={<ProductsPage />} />
        {/* dynamic route "/products/:id" */}
        <Route path="products/:id" element={<ProductDetailPage />} />
        {/* "/about" */}
        <Route path="about" element={<AboutPage />} />
        {/* catch-all */}
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
