/** The colour band a 0–10 rating falls into (mirrors RATING_BANDS in stats.py). */
export function ratingTone(rating) {
  if (rating === null || rating === undefined || rating === '') return 'hg-rating--none'
  const value = Number(rating)
  if (!Number.isFinite(value)) return 'hg-rating--none'
  if (value >= 8) return 'hg-rating--high'
  if (value >= 6) return 'hg-rating--mid'
  return 'hg-rating--low'
}
