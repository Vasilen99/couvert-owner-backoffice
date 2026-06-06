import { z } from 'zod'

const HoursSchema = z.object({
  mon: z.string().nullable(),
  tue: z.string().nullable(),
  wed: z.string().nullable(),
  thu: z.string().nullable(),
  fri: z.string().nullable(),
  sat: z.string().nullable(),
  sun: z.string().nullable(),
})

export const RestaurantSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  cityId: z.string(),
  planId: z.string(),
  cuisine: z.string(),
  priceBand: z.number(),
  avgSpendPerCover: z.number(),
  capacity: z.number(),
  address: z.string(),
  zone: z.string(),
  phone: z.string(),
  website: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  photoUrl: z.string(),
  description: z.string(),
  hours: HoursSchema,
  photoCount: z.number(),
  menuUploaded: z.boolean(),
  status: z.enum(['active', 'inactive', 'pending']),
  joinedAt: z.string().datetime(),
  ratingCount: z.number(),
  ratingOverall: z.number(),
  ratingFood: z.number(),
  ratingService: z.number(),
  ratingAmbiance: z.number(),
  ratingValue: z.number(),
  isPromoted: z.boolean(),
})

export type Restaurant = z.infer<typeof RestaurantSchema>
