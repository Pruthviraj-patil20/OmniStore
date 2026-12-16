const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const generatedOrderIds = new Set();

function randomInt(maxExclusive) {
  if (
    typeof window !== 'undefined' &&
    window.crypto &&
    typeof window.crypto.getRandomValues === 'function'
  ) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

/**
 * Generates a unique demo order number in the format:
 * OMNI-YYYY-AB1234 (e.g., OMNI-2026-AB1234).
 *
 * @returns {string}
 */
export function generateOrderId() {
  const year = new Date().getFullYear();

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const firstLetter = LETTERS[randomInt(LETTERS.length)];
    const secondLetter = LETTERS[randomInt(LETTERS.length)];
    const digits = String(randomInt(10000)).padStart(4, '0');
    const candidate = `OMNI-${year}-${firstLetter}${secondLetter}${digits}`;

    if (!generatedOrderIds.has(candidate)) {
      generatedOrderIds.add(candidate);
      return candidate;
    }
  }

  const fallback = `OMNI-${year}-OM${String(Date.now()).slice(-4)}`;
  generatedOrderIds.add(fallback);
  return fallback;
}
