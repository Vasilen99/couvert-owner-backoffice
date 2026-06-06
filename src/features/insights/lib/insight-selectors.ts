import { Booking } from '@/features/bookings/types'
import { Review } from '@/features/reviews/types'
import {
  getPendingBookings,
  getTodaysBookings,
  getUpcomingBookings,
  getCancelledBookings,
} from '@/features/bookings/lib/booking-selectors'
import { getAverageRating } from '@/features/reviews/lib/review-selectors'

export interface OwnerInsight {
  type: 'info' | 'warning' | 'success'
  message: string
  count?: number
}

/**
 * Generate insights for the owner dashboard
 */
export function generateOwnerInsights(
  bookings: Booking[],
  reviews: Review[]
): OwnerInsight[] {
  const insights: OwnerInsight[] = []

  // Pending bookings insight
  const pendingBookings = getPendingBookings(bookings)
  if (pendingBookings.length > 0) {
    insights.push({
      type: 'warning',
      message: `You have ${pendingBookings.length} pending ${
        pendingBookings.length === 1 ? 'booking' : 'bookings'
      } awaiting confirmation`,
      count: pendingBookings.length,
    })
  }

  // Today's bookings insight
  const todaysBookings = getTodaysBookings(bookings)
  if (todaysBookings.length > 0) {
    insights.push({
      type: 'info',
      message: `You have ${todaysBookings.length} ${
        todaysBookings.length === 1 ? 'booking' : 'bookings'
      } scheduled for today`,
      count: todaysBookings.length,
    })
  }

  // Upcoming bookings insight
  const upcomingBookings = getUpcomingBookings(bookings)
  if (upcomingBookings.length > 0) {
    insights.push({
      type: 'success',
      message: `${upcomingBookings.length} upcoming ${
        upcomingBookings.length === 1 ? 'booking' : 'bookings'
      } in your calendar`,
      count: upcomingBookings.length,
    })
  }

  // Cancellations and no-shows
  const cancelledBookings = getCancelledBookings(bookings)
  if (cancelledBookings.length > 0) {
    const rate = ((cancelledBookings.length / bookings.length) * 100).toFixed(1)
    insights.push({
      type: 'warning',
      message: `${cancelledBookings.length} cancelled or no-show bookings (${rate}% of total)`,
      count: cancelledBookings.length,
    })
  }

  // Average rating insight
  if (reviews.length > 0) {
    const avgRating = getAverageRating(reviews)
    insights.push({
      type: avgRating >= 4 ? 'success' : avgRating >= 3 ? 'info' : 'warning',
      message: `Your average rating is ${avgRating.toFixed(1)} / 5 based on ${
        reviews.length
      } ${reviews.length === 1 ? 'review' : 'reviews'}`,
    })
  }

  return insights
}

/**
 * Get busiest time slot from bookings
 */
export function getBusiestTimeSlot(bookings: Booking[]): string | null {
  if (bookings.length === 0) return null

  const hourCounts: Record<number, number> = {}

  bookings.forEach((booking) => {
    if (booking.reservedFor) {
      const date = new Date(booking.reservedFor)
      const hour = date.getHours()
      hourCounts[hour] = (hourCounts[hour] || 0) + 1
    }
  })

  const entries = Object.entries(hourCounts)
  if (entries.length === 0) return null

  const [busiestHour] = entries.reduce((max, current) =>
    current[1] > max[1] ? current : max
  )

  return `${String(busiestHour).padStart(2, '0')}:00`
}
