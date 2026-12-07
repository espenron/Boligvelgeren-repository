// Formatting of numbers for display. Always use these instead of formatting by hand.

export function formatPrice(priceNok: number): string {
  return `${priceNok.toLocaleString('nb-NO')} kr`
}

export function formatArea(areaM2: number): string {
  return `${areaM2} m²`
}

// 3 850 000 -> "3,85 mill. kr"
export function formatMillions(priceNok: number): string {
  return `${(priceNok / 1_000_000).toLocaleString('nb-NO', { maximumFractionDigits: 2 })} mill. kr`
}
