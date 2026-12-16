const FALLBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" fill="none">
  <rect width="400" height="300" fill="#F1F5F9"/>
  <rect x="148" y="92" width="104" height="84" rx="14" stroke="#94A3B8" stroke-width="4" fill="#FFFFFF"/>
  <circle cx="178" cy="122" r="9" fill="#CBD5E1"/>
  <path d="M160 162L188 134L208 152L222 138L240 162H160Z" fill="#CBD5E1"/>
  <text x="200" y="210" text-anchor="middle" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="600">Image unavailable</text>
</svg>`;

export const FALLBACK_PRODUCT_IMAGE = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(FALLBACK_SVG)}`;

/**
 * Replaces a broken image src with a clean inline SVG placeholder once.
 *
 * @param {React.SyntheticEvent<HTMLImageElement>} event
 */
export function handleImageError(event) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === 'true') {
    return;
  }
  img.dataset.fallbackApplied = 'true';
  img.src = FALLBACK_PRODUCT_IMAGE;
}
