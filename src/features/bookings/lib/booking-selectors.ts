import { Booking } from '../types'

/**
 * Get total number of bookings
 */
export function getTotalBookings(bookings: Booking[]): number {
  return bookings.length
}

/**
 * Get total number of covers (guests)
 */
export function getTotalCovers(bookings: Booking[]): number {
  return bookings.reduce((sum, booking) => sum + (booking.partySize ?? 0), 0)
}

/**
 * Get bookings by status
 */
export function getBookingsByStatus(
  bookings: Booking[],
  status: string
): Booking[] {
  return bookings.filter((booking) => booking.status === status)
}

/**
 * Get count of bookings by status
 */
export function getBookingsCountByStatus(
  bookings: Booking[],
  status: string
): number {
  return getBookingsByStatus(bookings, status).length
}

/**
 * Get upcoming bookings (reservedFor is in the future)
 */
export function getUpcomingBookings(bookings: Booking[]): Booking[] {
  const now = new Date()
  return bookings.filter((booking) => {
    if (!booking.reservedFor) return false
    const reservedDate = new Date(booking.reservedFor)
    return reservedDate > now && booking.status !== 'cancelled' && booking.status !== 'no_show'
  })
}

/**
 * Get bookings for today
 */
export function getTodaysBookings(bookings: Booking[]): Booking[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  return bookings.filter((booking) => {
    if (!booking.reservedFor) return false
    const reservedDate = new Date(booking.reservedFor)
    return reservedDate >= today && reservedDate < tomorrow
  })
}

/**
 * Get pending bookings (status is pending)
 */
export function getPendingBookings(bookings: Booking[]): Booking[] {
  return getBookingsByStatus(bookings, 'pending')
}

/**
 * Get confirmed bookings
 */
export function getConfirmedBookings(bookings: Booking[]): Booking[] {
  return getBookingsByStatus(bookings, 'confirmed')
}

/**
 * Get completed bookings
 */
export function getCompletedBookings(bookings: Booking[]): Booking[] {
  return getBookingsByStatus(bookings, 'completed')
}

/**
 * Get cancelled bookings
 */
export function getCancelledBookings(bookings: Booking[]): Booking[] {
  return bookings.filter((booking) => booking.status === 'cancelled' || booking.status === 'no_show' || booking.status === 'No_Show')
}

/**
 * Get no-show bookings
 */
export function getNoShowBookings(bookings: Booking[]): Booking[] {
  return bookings.filter((booking) => booking.status === 'no_show' || booking.status === 'No_Show')
}

/**
 * Sort bookings by reservation time (most recent first)
 */
export function sortBookingsByDate(
  bookings: Booking[],
  order: 'asc' | 'desc' = 'desc'
): Booking[] {
  return [...bookings].sort((a, b) => {
    const dateA = a.reservedFor ? new Date(a.reservedFor).getTime() : 0
    const dateB = b.reservedFor ? new Date(b.reservedFor).getTime() : 0
    return order === 'desc' ? dateB - dateA : dateA - dateB
  })
}
