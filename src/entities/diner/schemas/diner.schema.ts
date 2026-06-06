import { z } from 'zod'

export const DinerSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  email: z.string().email(),
  cityId: z.string().nullable(),
  language: z.string().nullable(),
  dietaryTags: z.array(z.string()),
  loyaltyTier: z.string().nullable(),
  totalVisits: z.number(),
  totalSpend: z.number(),
  joinedAt: z.string().datetime(),
  ageBand: z.string().nullable(),
  budgetPreference: z.string().nullable(),
})

export type Diner = z.infer<typeof DinerSchema>
