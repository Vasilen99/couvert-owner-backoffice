import { z } from 'zod'
import { fetchAPI } from './client'
import { BookingSchema, BookingStatus } from '@/features/bookings/schemas/booking.schema'

/**
 * Fetch all bookings for a restaurant
 */
export async function getBookingsByRestaurantId(restaurantId: string) {
  const data = await fetchAPI<unknown>(`/bookings?restaurantId=${restaurantId}`)
  return z.array(BookingSchema).parse(data)
}

/**
 * Fetch a single booking by ID
 */
export async function getBookingById(bookingId: string) {
  const data = await fetchAPI<unknown>(`/bookings/${bookingId}`)
  return BookingSchema.parse(data)
}

/**
 * Update booking status
 */
export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
): Promise<void> {
  await fetchAPI<unknown>(`/bookings/${bookingId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

/**
 * Fetch bookings with filters
 */
export interface BookingFilters {
  restaurantId: string
  status?: BookingStatus
  dateFrom?: string
  dateTo?: string
  search?: string
}

export async function getFilteredBookings(filters: BookingFilters) {
  const params = new URLSearchParams()
  params.append('restaurantId', filters.restaurantId)
  
  if (filters.status) {
    params.append('status', filters.status)
  }
  
  if (filters.dateFrom) {
    params.append('reservedFor_gte', filters.dateFrom)
  }
  
  if (filters.dateTo) {
    params.append('reservedFor_lte', filters.dateTo)
  }

  const data = await fetchAPI<unknown>(`/bookings?${params.toString()}`)
  let bookings = z.array(BookingSchema).parse(data)

  // Client-side search filter if needed
  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    bookings = bookings.filter(
      (booking) =>
        booking.id.toLowerCase().includes(searchLower) ||
        booking.dinerId.toLowerCase().includes(searchLower)
    )
  }

  return bookings
}
