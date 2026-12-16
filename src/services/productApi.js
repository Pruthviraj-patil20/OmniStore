import { normalizeCategory, normalizeProduct } from '../utils/normalizeProduct';

const API_BASE_URL = 'https://dummyjson.com';

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR' } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function fetchJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError('Requested resource was not found.', {
        status: 404,
        code: 'NOT_FOUND',
      });
    }

    throw new ApiError(`Request failed with status ${response.status}.`, {
      status: response.status,
      code: 'HTTP_ERROR',
    });
  }

  return response.json();
}

/**
 * Fetches the initial product catalogue from DummyJSON.
 */
export async function fetchProducts(limit = 30, { signal } = {}) {
  const data = await fetchJson(`${API_BASE_URL}/products?limit=${limit}`, {
    signal,
  });

  if (!Array.isArray(data?.products)) {
    throw new ApiError('Unexpected product catalogue format.', {
      code: 'INVALID_DATA',
    });
  }

  return data.products.map(normalizeProduct);
}

/**
 * Fetches all available product categories from DummyJSON.
 */
export async function fetchCategories({ signal } = {}) {
  const data = await fetchJson(`${API_BASE_URL}/products/categories`, {
    signal,
  });

  if (!Array.isArray(data)) {
    throw new ApiError('Unexpected categories format.', {
      code: 'INVALID_DATA',
    });
  }

  return data
    .map(normalizeCategory)
    .filter((category) => Boolean(category.slug));
}

/**
 * Fetches products belonging to a specific category slug.
 */
export async function fetchProductsByCategory(slug, { signal } = {}) {
  const safeSlug = typeof slug === 'string' ? slug.trim() : '';
  if (!safeSlug) {
    throw new ApiError('Category slug is required.', {
      code: 'INVALID_CATEGORY',
    });
  }

  const data = await fetchJson(
    `${API_BASE_URL}/products/category/${encodeURIComponent(safeSlug)}`,
    { signal }
  );

  if (!Array.isArray(data?.products)) {
    throw new ApiError('Unexpected category products format.', {
      code: 'INVALID_DATA',
    });
  }

  return data.products.map(normalizeProduct);
}

/**
 * Fetches a single product by ID from DummyJSON.
 * Validates positive numeric IDs upfront to avoid unnecessary API calls.
 */
export async function fetchProductById(id, { signal } = {}) {
  const rawId = String(id ?? '').trim();
  if (!/^\d+$/.test(rawId) || Number(rawId) <= 0) {
    throw new ApiError('Product not found.', {
      status: 404,
      code: 'PRODUCT_NOT_FOUND',
    });
  }

  try {
    const data = await fetchJson(`${API_BASE_URL}/products/${rawId}`, {
      signal,
    });
    return normalizeProduct(data);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      throw new ApiError('Product not found.', {
        status: 404,
        code: 'PRODUCT_NOT_FOUND',
      });
    }
    throw error;
  }
}

/**
 * Fetches related products in the same category, excluding the active product.
 */
export async function fetchRelatedProducts(
  categorySlug,
  excludeProductId,
  limit = 4,
  { signal } = {}
) {
  if (!categorySlug) {
    return [];
  }

  const data = await fetchJson(
    `${API_BASE_URL}/products/category/${encodeURIComponent(categorySlug)}?limit=${limit + 4}`,
    { signal }
  );

  if (!Array.isArray(data?.products)) {
    return [];
  }

  return data.products
    .filter((item) => Number(item.id) !== Number(excludeProductId))
    .slice(0, limit)
    .map(normalizeProduct);
}
