const MARKUP_BY_KEY = {
  "Official WhatsApp API": 300,
  SEO: 2000,
  "Performance Marketing:Starter": 2000,
};

/**
 * Parse a display price string and compute its strikethrough actual price.
 * @param {string} price
 * @param {string} serviceCategory
 * @param {string} packageName
 * @returns {{ basePrice: string, actualPrice: string | null, isNumeric: boolean }}
 */
export function parsePricing(price, serviceCategory = "Services", packageName = "") {
  const priceMatch = price.match(/^([\d,]+)(?:\s*\/\s*month)?(.*)$/i);
  if (!priceMatch) {
    return { basePrice: price, actualPrice: null, isNumeric: false };
  }

  const basePrice = `${priceMatch[1]}${priceMatch[2]}`;
  const markup =
    MARKUP_BY_KEY[`${serviceCategory}:${packageName}`] ??
    MARKUP_BY_KEY[serviceCategory] ??
    4000;
  const actualNumber = Number(priceMatch[1].replace(/,/g, "")) + markup;

  return {
    basePrice,
    actualPrice: `${actualNumber.toLocaleString("en-IN")}${priceMatch[2]}`,
    isNumeric: true,
  };
}
