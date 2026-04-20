/**
 * Format a number as USD currency string.
 * @param {number} n
 * @returns {string}
 */
export const currency = (n) =>
    n.toLocaleString(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    });

/**
 * Format a decimal as a percentage string (e.g. 0.05 → "5.0%").
 * @param {number} n
 * @returns {string}
 */
export const pct = (n) => `${(n * 100).toFixed(1)}%`;

