export default function ProductCard({ product, onDelete }) {
  return (
    <li className="p-4 border rounded flex items-center justify-between gap-3">
      <div>
        <h2 className="font-semibold">{product.title}</h2>
        <p className="text-sm text-gray-600">
          ${product.price} · {product.category}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onDelete(product.id)}
        className="px-3 py-1 text-sm border border-red-300 text-red-600 rounded hover:bg-red-50"
      >
        Delete
      </button>
    </li>
  );
}
