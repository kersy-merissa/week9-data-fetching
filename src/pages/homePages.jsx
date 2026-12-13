import { useEffect, useState } from "react";
import {
  createProduct,
  deleteProduct,
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
} from "../api/products";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

// Read a query parameter from the current browser URL
function getSearchParam(name, fallback) {
  return new URLSearchParams(window.location.search).get(name) ?? fallback;
}

export default function HomePage() {
  const limit = 8;

  // Initialize category and page from the URL query string
  const [category, setCategory] = useState(() => getSearchParam("category", ""));
  const [page, setPage] = useState(() => Number(getSearchParam("page", 1)));

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  // Form & mutation feedback state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  // Sync `category` and `page` to the browser URL without reloading
  useEffect(() => {
    const url = new URL(window.location.href);
    if (category) {
      url.searchParams.set("category", category);
    } else {
      url.searchParams.delete("category");
    }
    url.searchParams.set("page", String(page));
    window.history.replaceState(null, "", url);
  }, [category, page]);

  // Load categories and products in parallel using Promise.all (avoids a waterfall)
  useEffect(() => {
    const controller = new AbortController();
    const skip = (page - 1) * limit;
    setStatus("loading");
    setError(null);

    Promise.all([
      fetchCategories({ signal: controller.signal }),
      category
        ? fetchProductsByCategory(category, { limit, skip, signal: controller.signal })
        : fetchProducts({ limit, skip, signal: controller.signal }),
    ])
      .then(([categoryList, productsResponse]) => {
        setCategories(categoryList);

        setProducts(productsResponse.products);
        setTotal(productsResponse.total);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "CanceledError") return;
        setError(err.message);
        setStatus("error");
      });

    return () => controller.abort();
  }, [category, page]);

  // Handle "Add product" via event handler (POST)
  async function handleAddProduct({ title, price }) {
    setIsSubmitting(true);
    setFeedback("");
    try {
      const created = await createProduct({
        title,
        price,
        category: category || "general",
      });

      // Prepend the created product to the top of the current list
      setProducts((prev) => [created, ...prev]);
      setFeedback(`Added "${created.title}" (simulated by DummyJSON).`);
      return true;
    } catch (err) {
      setFeedback(err.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  // Handle "Delete" with optimistic removal and rollback on failure
  async function handleDelete(id) {
    const previousProducts = products;
    setFeedback("");

    // 1. Optimistically remove item from UI immediately
    setProducts((prev) => prev.filter((item) => item.id !== id));

    try {
      await deleteProduct(id);
      setFeedback(`Deleted product #${id} (simulated by DummyJSON).`);
    } catch (err) {
      // 2. Roll back to previous list if the API request fails
      setProducts(previousProducts);
      setFeedback(`Couldn't delete product #${id}: ${err.message}`);
    }
  }

  function handleCategoryChange(nextCategory) {
    setCategory(nextCategory);
    setPage(1); // Reset to page 1 when switching categories
  }

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Week 9 Mini-Shop</h1>
        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>
      </header>

      <CategoryFilter categories={categories} selected={category} onSelect={handleCategoryChange} />

      <ProductForm onAdd={handleAddProduct} isSubmitting={isSubmitting} />

      {feedback && <p className="text-sm text-blue-700">{feedback}</p>}

      {/* Loading / Error / Products List */}
      {status === "loading" && <p className="text-gray-600">Loading store data...</p>}
      {status === "error" && <p className="text-red-600">Error: {error}</p>}

      {status === "success" && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onDelete={handleDelete} />
          ))}
        </ul>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </main>
  );
}
