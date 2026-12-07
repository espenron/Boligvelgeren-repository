// Formatting of numbers for display. Always use these instead of formatting by hand.

export function formatPrice(priceNok: number): string {
  return `${priceNok.toLocaleString('nb-NO')} kr`
}

export function formatArea(areaM2: number): string {
  return `${areaM2} m²`
}
