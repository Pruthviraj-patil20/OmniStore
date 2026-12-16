import { convertUsdToInr } from './formatPrice';

/**
 * Converts a kebab-case category slug (e.g. "home-decoration") into
 * a readable title-cased display name ("Home Decoration").
 *
 * @param {string} slug
 * @returns {string}
 */
export function formatCategoryName(slug) {
  if (typeof slug !== 'string' || !slug.trim()) {
    return 'General';
  }

  return slug
    .trim()
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Normalizes a DummyJSON category entry (object or string) to { slug, name }.
 *
 * @param {string|{slug?: string, name?: string}} rawCategory
 * @returns {{slug: string, name: string}}
 */
export function normalizeCategory(rawCategory) {
  if (typeof rawCategory === 'string') {
    const slug = rawCategory.trim().toLowerCase();
    return {
      slug,
      name: formatCategoryName(slug),
    };
  }

  const slug =
    typeof rawCategory?.slug === 'string'
      ? rawCategory.slug.trim().toLowerCase()
      : '';
  const name =
    typeof rawCategory?.name === 'string' && rawCategory.name.trim()
      ? rawCategory.name.trim()
      : formatCategoryName(slug);

  return { slug, name };
}

/**
 * Normalizes a DummyJSON product response into OmniStore's unified
 * product shape while gracefully handling missing or optional fields.
 *
 * @param {object} rawProduct
 * @returns {object}
 */
export function normalizeProduct(rawProduct) {
  if (!rawProduct || typeof rawProduct !== 'object') {
    throw new Error('Invalid product payload received from API.');
  }

  const priceUsd = Number(rawProduct.price);
  const safePriceUsd = Number.isFinite(priceUsd) && priceUsd >= 0 ? priceUsd : 0;
  const price = convertUsdToInr(safePriceUsd);

  const rawDiscount = Number(rawProduct.discountPercentage);
  const discountPercentage =
    Number.isFinite(rawDiscount) && rawDiscount > 0
      ? Number(rawDiscount.toFixed(1))
      : 0;
  const discountBadgePercent = Math.round(discountPercentage);

  // DummyJSON's `price` is already the current selling price; derive the
  // pre-discount list price only for reference without discounting twice.
  const originalPrice =
    discountPercentage >= 1 && discountPercentage < 95 && price > 0
      ? Math.round(price / (1 - discountPercentage / 100))
      : null;

  const categorySlug =
    typeof rawProduct.category === 'string' && rawProduct.category.trim()
      ? rawProduct.category.trim().toLowerCase()
      : 'general';
  const category = formatCategoryName(categorySlug);

  const rawImages = Array.isArray(rawProduct.images)
    ? rawProduct.images.filter(
        (img) => typeof img === 'string' && img.trim().length > 0
      )
    : [];

  const thumbnail =
    typeof rawProduct.thumbnail === 'string' && rawProduct.thumbnail.trim()
      ? rawProduct.thumbnail.trim()
      : rawImages[0] || '';

  const images = Array.from(
    new Set(rawImages.length > 0 ? rawImages : thumbnail ? [thumbnail] : [])
  );

  const rawRating = Number(rawProduct.rating);
  const rating =
    Number.isFinite(rawRating) && rawRating >= 0
      ? Math.min(5, Number(rawRating.toFixed(2)))
      : 0;

  const rawStock = Number(rawProduct.stock);
  const stock =
    Number.isFinite(rawStock) && rawStock >= 0 ? Math.floor(rawStock) : 0;

  const availabilityStatus =
    typeof rawProduct.availabilityStatus === 'string' &&
    rawProduct.availabilityStatus.trim()
      ? rawProduct.availabilityStatus.trim()
      : stock > 0
        ? 'In Stock'
        : 'Out of Stock';

  const reviews = Array.isArray(rawProduct.reviews)
    ? rawProduct.reviews
        .filter((review) => review && typeof review === 'object')
        .map((review, index) => ({
          id: `${rawProduct.id}-review-${index}`,
          rating: Math.min(5, Math.max(0, Number(review.rating) || 0)),
          comment:
            typeof review.comment === 'string' && review.comment.trim()
              ? review.comment.trim()
              : 'No review comment provided.',
          date: review.date || '',
          reviewerName:
            typeof review.reviewerName === 'string' && review.reviewerName.trim()
              ? review.reviewerName.trim()
              : 'Verified Buyer',
        }))
    : [];

  return {
    id: rawProduct.id,
    title:
      typeof rawProduct.title === 'string' && rawProduct.title.trim()
        ? rawProduct.title.trim()
        : 'Untitled Product',
    description:
      typeof rawProduct.description === 'string' && rawProduct.description.trim()
        ? rawProduct.description.trim()
        : 'No description is currently available for this product.',
    price,
    priceUsd: safePriceUsd,
    originalPrice,
    discountPercentage,
    discountBadgePercent,
    onSale: discountPercentage >= 12,
    category,
    categorySlug,
    thumbnail,
    image: thumbnail,
    images,
    rating,
    stock,
    availabilityStatus,
    brand:
      typeof rawProduct.brand === 'string' && rawProduct.brand.trim()
        ? rawProduct.brand.trim()
        : '',
    sku:
      typeof rawProduct.sku === 'string' && rawProduct.sku.trim()
        ? rawProduct.sku.trim()
        : '',
    weight:
      typeof rawProduct.weight === 'number' && Number.isFinite(rawProduct.weight)
        ? rawProduct.weight
        : null,
    dimensions:
      rawProduct.dimensions && typeof rawProduct.dimensions === 'object'
        ? rawProduct.dimensions
        : null,
    warrantyInformation:
      typeof rawProduct.warrantyInformation === 'string'
        ? rawProduct.warrantyInformation.trim()
        : '',
    shippingInformation:
      typeof rawProduct.shippingInformation === 'string'
        ? rawProduct.shippingInformation.trim()
        : '',
    returnPolicy:
      typeof rawProduct.returnPolicy === 'string'
        ? rawProduct.returnPolicy.trim()
        : '',
    minimumOrderQuantity:
      typeof rawProduct.minimumOrderQuantity === 'number' &&
      Number.isFinite(rawProduct.minimumOrderQuantity)
        ? rawProduct.minimumOrderQuantity
        : null,
    tags: Array.isArray(rawProduct.tags)
      ? rawProduct.tags.filter((tag) => typeof tag === 'string' && tag.trim())
      : [],
    reviews,
  };
}
