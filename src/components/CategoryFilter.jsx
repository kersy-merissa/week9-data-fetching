export default function CategoryFilter({ categories, selected, onSelect }) {
  const buttonClass = (active) =>
    `px-3 py-1 rounded border ${active ? "bg-blue-600 text-white" : "bg-white"}`;

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => onSelect("")} className={buttonClass(selected === "")}>
        All
      </button>
      {categories.slice(0, 8).map((cat) => {
        const slug = typeof cat === "string" ? cat : cat.slug;
        const label = typeof cat === "string" ? cat : cat.name;
        return (
          <button
            key={slug}
            type="button"
            onClick={() => onSelect(slug)}
            className={buttonClass(selected === slug)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
