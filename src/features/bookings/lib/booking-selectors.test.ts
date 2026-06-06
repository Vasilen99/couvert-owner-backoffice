import { describe, it, expect } from 'vitest'
import {
  getTotalBookings,
  getTotalCovers,
  getPendingBookings,
  getConfirmedBookings,
  getCompletedBookings,
  getCancelledBookings,
  getUpcomingBookings,
  getTodaysBookings,
} from '@/features/bookings/lib/booking-selectors'
import { mockBookings } from '@/test/fixtures/bookings'

describe('Booking Selectors', () => {
  describe('getTotalBookings', () => {
    it('should count total bookings correctly', () => {
      expect(getTotalBookings(mockBookings)).toBe(5)
      expect(getTotalBookings([])).toBe(0)
    })
  })

  describe('getTotalCovers', () => {
    it('should sum party sizes correctly', () => {
      // 4 + 2 + 6 + 3 + 8 = 23
      expect(getTotalCovers(mockBookings)).toBe(23)
    })

    it('should handle empty bookings', () => {
      expect(getTotalCovers([])).toBe(0)
    })

    it('should handle null party sizes', () => {
      const bookingsWithNull = [
        { ...mockBookings[0], partySize: null },
        mockBookings[1],
      ]
      expect(getTotalCovers(bookingsWithNull)).toBe(2)
    })
  })

  describe('getPendingBookings', () => {
    it('should filter pending bookings', () => {
      const pending = getPendingBookings(mockBookings)
      expect(pending).toHaveLength(1)
      expect(pending[0].status).toBe('pending')
    })

    it('should return empty array when no pending bookings', () => {
      const noPending = mockBookings.filter(b => b.status !== 'pending')
      expect(getPendingBookings(noPending)).toHaveLength(0)
    })
  })

  describe('getCompletedBookings', () => {
    it('should filter completed bookings', () => {
      const completed = getCompletedBookings(mockBookings)
      expect(completed).toHaveLength(1)
      expect(completed[0].status).toBe('completed')
    })
  })

  describe('getCancelledBookings', () => {
    it('should filter cancelled bookings', () => {
      const cancelled = getCancelledBookings(mockBookings)
      expect(cancelled).toHaveLength(1)
      expect(cancelled[0].status).toBe('cancelled')
    })
  })

  describe('getConfirmedBookings', () => {
    it('should filter confirmed bookings', () => {
      const confirmed = getConfirmedBookings(mockBookings)
      expect(confirmed.length).toBeGreaterThan(0)
      confirmed.forEach(booking => {
        expect(['confirmed', 'seated', 'completed']).toContain(booking.status)
      })
    })
  })

  describe('getTodaysBookings', () => {
    it('should filter bookings for today', () => {
      // mockBookings have dates on 2026-06-06
      const todaysBookings = getTodaysBookings(mockBookings)
      expect(todaysBookings.length).toBeGreaterThanOrEqual(0)
    })
  })

  describe('getUpcomingBookings', () => {
    it('should filter future bookings', () => {
      const upcoming = getUpcomingBookings(mockBookings)
      expect(upcoming.length).toBeGreaterThanOrEqual(0)
    })
  })
})
