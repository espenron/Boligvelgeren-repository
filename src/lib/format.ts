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

// Short label for a from–to filter, e.g. "4–6 mill. kr", "Fra 50 m²", "Til 6 mill. kr".
export function formatRange(
  min: number | null,
  max: number | null,
  format: (value: number) => string,
): string {
  if (min !== null && max !== null) {
    const [from] = format(min).split(' ')
    return `${from}–${format(max)}`
  }
  if (min !== null) return `Fra ${format(min)}`
  if (max !== null) return `Til ${format(max)}`
  return 'Alle'
}
