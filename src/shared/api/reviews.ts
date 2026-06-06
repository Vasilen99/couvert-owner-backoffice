import { z } from 'zod'
import { fetchAPI } from './client'
import { ReviewSchema } from '@/features/reviews/schemas/review.schema'

/**
 * Fetch all reviews for a restaurant
 */
export async function getReviewsByRestaurantId(restaurantId: string) {
  const data = await fetchAPI<unknown>(`/reviews?restaurantId=${restaurantId}`)
  return z.array(ReviewSchema).parse(data)
}

/**
 * Fetch a single review by ID
 */
export async function getReviewById(reviewId: string) {
  const data = await fetchAPI<unknown>(`/reviews/${reviewId}`)
  return ReviewSchema.parse(data)
}

/**
 * Reply to a review
 */
export async function replyToReview(
  reviewId: string,
  reply: string
): Promise<void> {
  await fetchAPI<unknown>(`/reviews/${reviewId}`, {
    method: 'PATCH',
    body: JSON.stringify({
      reply,
      repliedAt: new Date().toISOString(),
    }),
  })
}

/**
 * Report a review
 */
export async function reportReview(reviewId: string): Promise<void> {
  await fetchAPI<unknown>(`/reviews/${reviewId}`, {
    method: 'PATCH',
    body: JSON.stringify({
      isReported: true,
    }),
  })
}

/**
 * Get unanswered reviews
 */
export async function getUnansweredReviews(restaurantId: string) {
  const data = await fetchAPI<unknown>(
    `/reviews?restaurantId=${restaurantId}&reply=null`
  )
  return z.array(ReviewSchema).parse(data)
}

/**
 * Get reported reviews
 */
export async function getReportedReviews(restaurantId: string) {
  const data = await fetchAPI<unknown>(
    `/reviews?restaurantId=${restaurantId}&isReported=true`
  )
  return z.array(ReviewSchema).parse(data)
}
