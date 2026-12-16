import '../styles/CategoryFilter.css';

function CategoryFilter({ categories = [], selectedCategory, onSelectCategory }) {
  return (
    <div
      className="category-filter"
      role="group"
      aria-label="Filter products by category"
    >
      {categories.map((category) => {
        const isActive = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            className={`category-pill ${isActive ? 'is-active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
