/** The colour band a 0–10 rating falls into. */
export function ratingTone(rating) {
  if (rating === null || rating === undefined || rating === '') return 'hg-rating--none'
  const value = Number(rating)
  if (!Number.isFinite(value)) return 'hg-rating--none'
  if (value >= 8) return 'hg-rating--high'
  if (value >= 5) return 'hg-rating--mid'
  return 'hg-rating--low'
}
