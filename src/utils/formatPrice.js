/**
 * Demo USD-to-INR conversion rate used across OmniStore so DummyJSON USD
 * prices display consistently in Indian Rupees (INR).
 * 1 USD = ₹85 INR (documented demo conversion rate).
 */
export const USD_TO_INR_RATE = 85;

/**
 * Converts a USD numeric price into a rounded whole-rupee INR amount.
 *
 * @param {number|string} usdAmount
 * @returns {number}
 */
export function convertUsdToInr(usdAmount) {
  const numericAmount = Number(usdAmount);
  if (!Number.isFinite(numericAmount) || numericAmount < 0) {
    return 0;
  }
  return Math.round(numericAmount * USD_TO_INR_RATE);
}

/**
 * Formats an INR numeric amount for display across product cards,
 * product detail pages, and shopping cart totals.
 *
 * @param {number} inrAmount
 * @returns {string}
 */
export function formatPrice(inrAmount) {
  const safeAmount =
    typeof inrAmount === 'number' && Number.isFinite(inrAmount) ? inrAmount : 0;

  return safeAmount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
}
