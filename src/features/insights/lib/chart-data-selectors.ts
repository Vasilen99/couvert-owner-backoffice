import { Booking } from '@/features/bookings/types'
import { Review } from '@/features/reviews/types'
import { startOfDay, subDays, format, eachDayOfInterval, startOfMonth, eachMonthOfInterval, subMonths } from 'date-fns'

/**
 * Get bookings trend data for the last 30 days
 */
export function getBookingsTrendData(bookings: Booking[]) {
  const today = new Date()
  const thirtyDaysAgo = subDays(today, 29)
  
  const days = eachDayOfInterval({ start: thirtyDaysAgo, end: today })
  
  return days.map(day => {
    const dayStart = startOfDay(day)
    const dayEnd = new Date(dayStart)
    dayEnd.setHours(23, 59, 59, 999)
    
    const dayBookings = bookings.filter(booking => {
      if (!booking.reservedFor) return false
      const bookingDate = new Date(booking.reservedFor)
      if (isNaN(bookingDate.getTime())) return false
      return bookingDate >= dayStart && bookingDate <= dayEnd
    })
    
    const completed = dayBookings.filter(b => b.status?.toLowerCase() === 'completed').length
    const cancelled = dayBookings.filter(b => 
      b.status?.toLowerCase() === 'cancelled' || b.status?.toLowerCase() === 'no_show'
    ).length
    
    return {
      date: format(day, 'MMM dd'),
      fullDate: format(day, 'yyyy-MM-dd'),
      bookings: dayBookings.length,
      completed,
      cancelled,
      covers: dayBookings.reduce((sum, b) => sum + (b.partySize ?? 0), 0),
    }
  })
}

/**
 * Get bookings by status distribution
 */
export function getStatusDistribution(bookings: Booking[]) {
  const statusMap = new Map<string, number>()
  
  bookings.forEach(booking => {
    const status = booking.status?.toLowerCase() || 'unknown'
    statusMap.set(status, (statusMap.get(status) || 0) + 1)
  })
  
  const statusLabels: Record<string, string> = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    seated: 'Seated',
    completed: 'Completed',
    cancelled: 'Cancelled',
    no_show: 'No Show',
    walked_in: 'Walk-in',
    unknown: 'Unknown',
  }
  
  const statusColors: Record<string, string> = {
    pending: '#f59e0b', // amber
    confirmed: '#3b82f6', // blue
    seated: '#8b5cf6', // purple
    completed: '#10b981', // emerald
    cancelled: '#f43f5e', // rose
    no_show: '#ef4444', // red
    walked_in: '#06b6d4', // cyan
    unknown: '#6b7280', // gray
  }
  
  return Array.from(statusMap.entries()).map(([status, count]) => ({
    name: statusLabels[status] || status,
    value: count,
    fill: statusColors[status] || '#6b7280',
  }))
}

/**
 * Get bookings by channel/source distribution
 */
export function getChannelDistribution(bookings: Booking[]) {
  const channelMap = new Map<string, number>()
  
  bookings.forEach(booking => {
    const channel = booking.channel || 'unknown'
    channelMap.set(channel, (channelMap.get(channel) || 0) + 1)
  })
  
  const channelLabels: Record<string, string> = {
    couvert_web: 'Web',
    couvert_app: 'App',
    restaurant_widget: 'Widget',
    phone: 'Phone',
    walk_in: 'Walk-in',
    unknown: 'Unknown',
  }
  
  return Array.from(channelMap.entries()).map(([channel, count]) => ({
    name: channelLabels[channel] || channel,
    value: count,
    percentage: 0, // Will be calculated later
  })).sort((a, b) => b.value - a.value)
}

/**
 * Get party size distribution
 */
export function getPartySizeDistribution(bookings: Booking[]) {
  const sizeMap = new Map<number, number>()
  
  bookings.forEach(booking => {
    const size = booking.partySize || 0
    if (size > 0) {
      sizeMap.set(size, (sizeMap.get(size) || 0) + 1)
    }
  })
  
  return Array.from(sizeMap.entries())
    .map(([size, count]) => ({
      size: size.toString(),
      bookings: count,
    }))
    .sort((a, b) => parseInt(a.size) - parseInt(b.size))
}

/**
 * Get hourly booking distribution (peak times)
 */
export function getHourlyDistribution(bookings: Booking[]) {
  const hourMap = new Map<number, number>()
  
  // Initialize all hours
  for (let i = 0; i < 24; i++) {
    hourMap.set(i, 0)
  }
  
  bookings.forEach(booking => {
    if (!booking.reservedFor) return
    const date = new Date(booking.reservedFor)
    if (isNaN(date.getTime())) return
    const hour = date.getHours()
    hourMap.set(hour, (hourMap.get(hour) || 0) + 1)
  })
  
  return Array.from(hourMap.entries())
    .map(([hour, count]) => ({
      hour: hour.toString().padStart(2, '0') + ':00',
      bookings: count,
    }))
    .filter(item => item.bookings > 0) // Only show hours with bookings
}

/**
 * Get day of week distribution
 */
export function getDayOfWeekDistribution(bookings: Booking[]) {
  const dayMap = new Map<number, { bookings: number; covers: number }>()
  
  // Initialize all days
  for (let i = 0; i < 7; i++) {
    dayMap.set(i, { bookings: 0, covers: 0 })
  }
  
  bookings.forEach(booking => {
    if (!booking.reservedFor) return
    const date = new Date(booking.reservedFor)
    const day = date.getDay()
    
    // Ensure day is valid (0-6)
    if (day < 0 || day > 6) return
    
    const current = dayMap.get(day)
    if (!current) return
    
    dayMap.set(day, {
      bookings: current.bookings + 1,
      covers: current.covers + (booking.partySize ?? 0),
    })
  })
  
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  
  return Array.from(dayMap.entries()).map(([day, data]) => ({
    day: dayNames[day] || 'Unknown',
    shortDay: (dayNames[day] || 'Unknown').substring(0, 3),
    bookings: data?.bookings ?? 0,
    covers: data?.covers ?? 0,
  }))
}

/**
 * Get rating distribution
 */
export function getRatingDistribution(reviews: Review[]) {
  const ratingMap = new Map<number, number>()
  
  // Initialize all ratings
  for (let i = 1; i <= 5; i++) {
    ratingMap.set(i, 0)
  }
  
  reviews.forEach(review => {
    const rating = Math.round(review.overallRating ?? 0)
    if (rating >= 1 && rating <= 5) {
      ratingMap.set(rating, (ratingMap.get(rating) || 0) + 1)
    }
  })
  
  return Array.from(ratingMap.entries())
    .map(([rating, count]) => ({
      rating: `${rating} ★`,
      count,
    }))
    .reverse() // Show 5 stars first
}

/**
 * Get reviews trend over time (last 6 months)
 */
export function getReviewsTrendData(reviews: Review[]) {
  const today = new Date()
  const sixMonthsAgo = subMonths(today, 5)
  
  const months = eachMonthOfInterval({ start: startOfMonth(sixMonthsAgo), end: startOfMonth(today) })
  
  return months.map(month => {
    const monthStart = startOfMonth(month)
    const monthEnd = new Date(monthStart)
    monthEnd.setMonth(monthEnd.getMonth() + 1)
    monthEnd.setSeconds(monthEnd.getSeconds() - 1)
    
    const monthReviews = reviews.filter(review => {
      if (!review.createdAt) return false
      const reviewDate = new Date(review.createdAt)
      if (isNaN(reviewDate.getTime())) return false
      return reviewDate >= monthStart && reviewDate <= monthEnd
    })
    
    const totalRating = monthReviews.reduce((sum, r) => sum + (r.overallRating ?? 0), 0)
    const avgRating = monthReviews.length > 0 ? totalRating / monthReviews.length : 0
    
    return {
      month: format(month, 'MMM yyyy'),
      reviews: monthReviews.length,
      avgRating: parseFloat(avgRating.toFixed(2)),
    }
  })
}

/**
 * Get conversion metrics (booking lifecycle)
 */
export function getConversionMetrics(bookings: Booking[]) {
  const total = bookings.length
  const confirmed = bookings.filter(b => 
    b.status?.toLowerCase() === 'confirmed' || 
    b.status?.toLowerCase() === 'seated' ||
    b.status?.toLowerCase() === 'completed'
  ).length
  const completed = bookings.filter(b => b.status?.toLowerCase() === 'completed').length
  const cancelled = bookings.filter(b => 
    b.status?.toLowerCase() === 'cancelled' || 
    b.status?.toLowerCase() === 'no_show'
  ).length
  
  return [
    { stage: 'Total Bookings', count: total, percentage: 100 },
    { stage: 'Confirmed', count: confirmed, percentage: total > 0 ? (confirmed / total) * 100 : 0 },
    { stage: 'Completed', count: completed, percentage: total > 0 ? (completed / total) * 100 : 0 },
    { stage: 'Lost', count: cancelled, percentage: total > 0 ? (cancelled / total) * 100 : 0 },
  ].map(item => ({
    ...item,
    percentage: parseFloat(item.percentage.toFixed(1)),
  }))
}

/**
 * Get average covers by time period
 */
export function getAverageCoversMetrics(bookings: Booking[]) {
  const completedBookings = bookings.filter(b => b.status?.toLowerCase() === 'completed')
  
  if (completedBookings.length === 0) {
    return {
      avgPerBooking: 0,
      avgPerDay: 0,
      avgPerWeek: 0,
      totalCovers: 0,
    }
  }
  
  const totalCovers = completedBookings.reduce((sum, b) => sum + (b.partySize ?? 0), 0)
  
  // Get unique days with bookings
  const uniqueDays = new Set(
    completedBookings
      .filter(b => {
        if (!b.reservedFor) return false
        const date = new Date(b.reservedFor)
        return !isNaN(date.getTime())
      })
      .map(b => format(new Date(b.reservedFor!), 'yyyy-MM-dd'))
  )
  
  return {
    avgPerBooking: parseFloat((totalCovers / completedBookings.length).toFixed(1)),
    avgPerDay: uniqueDays.size > 0 ? parseFloat((totalCovers / uniqueDays.size).toFixed(1)) : 0,
    avgPerWeek: uniqueDays.size > 0 ? parseFloat(((totalCovers / uniqueDays.size) * 7).toFixed(1)) : 0,
    totalCovers,
  }
}
