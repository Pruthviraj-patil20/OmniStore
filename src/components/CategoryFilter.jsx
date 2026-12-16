import ErrorState from './ErrorState';
import '../styles/CategoryFilter.css';

function CategoryFilter({
  categories = [],
  selectedCategory,
  onSelectCategory,
  error = null,
  onRetry = null,
}) {
  return (
    <div className="category-filter-wrapper">
      <div
        className="category-filter"
        role="group"
        aria-label="Filter products by category"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category.slug;

          return (
            <button
              key={category.slug}
              type="button"
              className={`category-pill ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category.slug)}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      {error && (
        <ErrorState variant="inline" message={error} onRetry={onRetry} />
      )}
    </div>
  );
}

export default CategoryFilter;
