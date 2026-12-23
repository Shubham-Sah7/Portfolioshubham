// The festive touches (snow, Ronaldo's Santa cap and greeting) only show
// from 1 December to 5 January, so they switch themselves off each year.
export function isFestiveSeason(date: Date = new Date()): boolean {
  const month = date.getMonth() // 0 = January
  return month === 11 || (month === 0 && date.getDate() <= 5)
}

// The New Year being welcomed: next year in December, this year in January
export function festiveNewYear(date: Date = new Date()): number {
  return date.getMonth() === 11 ? date.getFullYear() + 1 : date.getFullYear()
}
