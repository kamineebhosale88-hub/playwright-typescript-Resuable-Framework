/** Return a numeric value from a price string such as "$29.99". */
export function parsePrice(priceText: string): number {
  return Number(priceText.replace('$', '').trim());
}

/** Compare two string arrays for ascending alphabetical order. */
export function isAlphabeticallySorted(values: string[]): boolean {
  const expected = [...values].sort((a, b) => a.localeCompare(b));
  return values.every((value, index) => value === expected[index]);
}

/** Compare numbers for ascending order without changing the input array. */
export function isAscending(values: number[]): boolean {
  return values.every((value, index) => index === 0 || values[index - 1] <= value);
}
