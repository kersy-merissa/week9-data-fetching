import { api } from "./client.js"

// Layer 2 (service): pure async functions. No React in this file.
// They work in a hook, in Node, or in a test. Every read accepts an AbortSignal so a hook can cancel it.

// GET /products?limit=&skip=  ->  { products, total, skip, limit }
export async function fetchProducts({ limit = 12, skip = 0, signal } = {}) {
  const { data } = await api.get("/products", { params: { limit, skip }, signal })
  return data
}

// GET /products/:id
export async function fetchProduct(id, { signal } = {}) {
  const { data } = await api.get(`/products/${id}`, { signal })
  return data
}

// GET /products/category-list  ->  ["beauty", "fragrances", ...]
export async function fetchCategories({ signal } = {}) {
  const { data } = await api.get("/products/category-list", { signal })
  return data
}

// GET /products/category/:category?limit=&skip=
export async function fetchProductsByCategory(category, { limit = 12, skip = 0, signal } = {}) {
  const { data } = await api.get(`/products/category/${category}`, { params: { limit, skip }, signal })
  return data
}

// GET /products/search?q=
export async function searchProducts(query, { limit = 12, skip = 0, signal } = {}) {
  const { data } = await api.get("/products/search", { params: { q: query, limit, skip }, signal })
  return data
}

// POST /products/add   (DummyJSON simulates it: nothing is really saved)
export async function createProduct(product) {
  const { data } = await api.post("/products/add", product)
  return data
}

// DELETE /products/:id   (simulated as well)
export async function deleteProduct(id) {
  const { data } = await api.delete(`/products/${id}`)
  return data
}
