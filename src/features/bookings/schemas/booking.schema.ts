import { z } from 'zod'

// Accept any string for status since API has inconsistent values (No_Show, no_show, walked_in, etc)
export const BookingStatusSchema = z.string().nullish()

// Known status values for UI - not enforced in validation
export const KNOWN_BOOKING_STATUSES = [
  'pending',
  'confirmed',
  'seated',
  'completed',
  'cancelled',
  'no_show',
  'No_Show', // API inconsistency
  'walked_in',
] as const

export const ServiceShiftSchema = z.enum(['breakfast', 'lunch', 'dinner']).nullable()

export const ChannelSchema = z.enum([
  'couvert_web',
  'couvert_app',
  'restaurant_widget',
  'phone',
  'walk_in',
]).nullable()

export const OccasionSchema = z.enum([
  'casual',
  'birthday',
  'anniversary',
  'business',
  'date',
  'celebration',
]).nullable()

export const BookingSchema = z.object({
  id: z.string(),
  restaurantId: z.string(),
  dinerId: z.string(),
  tableId: z.string().nullish(),
  reservedFor: z.string().nullish(), // Can be null/undefined, handle datetime parsing in components
  partySize: z.number().int().positive().nullish(),
  serviceShift: ServiceShiftSchema,
  status: BookingStatusSchema,
  channel: ChannelSchema,
  isNewGuest: z.boolean(),
  occasion: OccasionSchema.nullish(),
  promotionId: z.string().nullish(),
  promoCode: z.string().nullish(),
  discountPct: z.number().nullish(),
  depositAmount: z.number().nullish(),
  billTotal: z.number().nullish(),
  specialRequest: z.string().nullish(),
  seatedAt: z.string().nullish(),
  leftAt: z.string().nullish(),
  cancelledAt: z.string().nullish(),
  createdAt: z.string().nullish(),
})

export type Booking = z.infer<typeof BookingSchema>
export type BookingStatus = string | null | undefined
export type ServiceShift = z.infer<typeof ServiceShiftSchema>
export type Channel = z.infer<typeof ChannelSchema>
export type Occasion = z.infer<typeof OccasionSchema>
