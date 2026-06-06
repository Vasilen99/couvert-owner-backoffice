import { Review } from '../types'

/**
 * Get total number of reviews
 */
export function getTotalReviews(reviews: Review[]): number {
  return reviews.length
}

/**
 * Get average overall rating
 */
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0
  const sum = reviews.reduce((acc, review) => acc + review.overallRating, 0)
  return sum / reviews.length
}

/**
 * Get average rating for a specific category
 */
export function getAverageCategoryRating(
  reviews: Review[],
  category: 'food' | 'service' | 'ambiance' | 'value'
): number {
  if (reviews.length === 0) return 0
  const ratingKey = `${category}Rating` as keyof Review
  const sum = reviews.reduce((acc, review) => {
    const rating = review[ratingKey]
    return acc + (typeof rating === 'number' ? rating : 0)
  }, 0)
  return sum / reviews.length
}

/**
 * Get recommendation rate (percentage of reviews that recommended)
 */
export function getRecommendationRate(reviews: Review[]): number {
  if (reviews.length === 0) return 0
  const recommended = reviews.filter((review) => review.recommended).length
  return (recommended / reviews.length) * 100
}

/**
 * Get unanswered reviews count
 */
export function getUnansweredReviewsCount(reviews: Review[]): number {
  return reviews.filter((review) => !review.reply).length
}

/**
 * Get reported reviews count
 */
export function getReportedReviewsCount(reviews: Review[]): number {
  return reviews.filter((review) => review.isReported).length
}

/**
 * Get recent reviews (sorted by creation date)
 */
export function getRecentReviews(
  reviews: Review[],
  limit?: number
): Review[] {
  const sorted = [...reviews].sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0
    return dateB - dateA
  })
  return limit ? sorted.slice(0, limit) : sorted
}
