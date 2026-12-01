// src/api/products.js
const API_URL = "https://fakestoreapi.com/products";

/**
 * Fetch all products from the API
 */
export async function fetchProducts() {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data;
}

/**
 * Fetch a single product by id
 */
export async function fetchProduct(id) {
  const res = await fetch(`${API_URL}/${id}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch product with id ${id}`);
  }

  const data = await res.json();
  return data;
}
