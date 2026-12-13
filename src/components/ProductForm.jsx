import { useState } from "react";

// onAdd returns true when the product was saved, so the inputs can be cleared
export default function ProductForm({ onAdd, isSubmitting }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !price) return;

    const saved = await onAdd({ title: title.trim(), price: Number(price) });
    if (saved) {
      setTitle("");
      setPrice("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 p-4 border rounded bg-gray-50">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Product title"
        className="border px-3 py-1.5 rounded bg-white"
        required
      />
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
        min="1"
        className="border px-3 py-1.5 rounded bg-white w-28"
        required
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-4 py-1.5 rounded bg-blue-600 text-white disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : "Add Product"}
      </button>
    </form>
  );
}
