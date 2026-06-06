import { z } from 'zod'

export const ReviewSourceSchema = z.enum(['couvert', 'google', 'tripadvisor'])

// Use z.string() instead of enum to handle unexpected tag values from the API
export const ReviewSchema = z.object({
  id: z.string(),
  bookingId: z.string(),
  restaurantId: z.string(),
  dinerId: z.string(),
  overallRating: z.number().min(1).max(5),
  foodRating: z.number().min(1).max(5),
  serviceRating: z.number().min(1).max(5),
  ambianceRating: z.number().min(1).max(5),
  valueRating: z.number().min(1).max(5),
  tags: z.array(z.string()), // Accept any string tags
  recommended: z.boolean(),
  source: ReviewSourceSchema,
  comment: z.string().nullable(),
  reply: z.string().nullable(),
  repliedAt: z.string().nullable(),
  isReported: z.boolean(),
  createdAt: z.string().nullable(),
})

export type Review = z.infer<typeof ReviewSchema>
export type ReviewSource = z.infer<typeof ReviewSourceSchema>

// Export known tag values for UI purposes
export const KNOWN_REVIEW_TAGS = [
  'great-food',
  'great-service',
  'lovely-ambiance',
  'great-value',
  'poor-food',
  'slow-service',
  'noisy',
  'overpriced',
] as const
