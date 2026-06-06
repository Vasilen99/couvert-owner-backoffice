import { describe, it, expect } from 'vitest'
import {
  getStatusDistribution,
  getChannelDistribution,
  getPartySizeDistribution,
  getDayOfWeekDistribution,
  getAverageCoversMetrics,
} from '@/features/insights/lib/chart-data-selectors'
import { mockBookings } from '@/test/fixtures/bookings'

describe('Chart Data Selectors', () => {
  describe('getStatusDistribution', () => {
    it('should group bookings by status', () => {
      const distribution = getStatusDistribution(mockBookings)
      
      expect(distribution.length).toBeGreaterThan(0)
      expect(distribution.every(item => item.name && item.value > 0)).toBe(true)
    })

    it('should include color for each status', () => {
      const distribution = getStatusDistribution(mockBookings)
      
      distribution.forEach(item => {
        expect(item.fill).toBeTruthy()
        expect(item.fill).toMatch(/^#/)
      })
    })
  })

  describe('getChannelDistribution', () => {
    it('should group bookings by channel', () => {
      const distribution = getChannelDistribution(mockBookings)
      
      expect(distribution.length).toBeGreaterThan(0)
      expect(distribution.every(item => item.name && item.value > 0)).toBe(true)
    })

    it('should sort by value descending', () => {
      const distribution = getChannelDistribution(mockBookings)
      
      for (let i = 0; i < distribution.length - 1; i++) {
        expect(distribution[i].value).toBeGreaterThanOrEqual(distribution[i + 1].value)
      }
    })
  })

  describe('getPartySizeDistribution', () => {
    it('should group bookings by party size', () => {
      const distribution = getPartySizeDistribution(mockBookings)
      
      expect(distribution.length).toBeGreaterThan(0)
      expect(distribution.every(item => item.size && item.bookings > 0)).toBe(true)
    })

    it('should sort by size ascending', () => {
      const distribution = getPartySizeDistribution(mockBookings)
      
      for (let i = 0; i < distribution.length - 1; i++) {
        const currentSize = parseInt(distribution[i].size)
        const nextSize = parseInt(distribution[i + 1].size)
        expect(currentSize).toBeLessThanOrEqual(nextSize)
      }
    })
  })

  describe('getDayOfWeekDistribution', () => {
    it('should return 7 days', () => {
      const distribution = getDayOfWeekDistribution(mockBookings)
      
      expect(distribution).toHaveLength(7)
    })

    it('should include day names', () => {
      const distribution = getDayOfWeekDistribution(mockBookings)
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      
      distribution.forEach(item => {
        expect(dayNames).toContain(item.day)
        expect(item.shortDay).toHaveLength(3)
      })
    })

    it('should count bookings and covers per day', () => {
      const distribution = getDayOfWeekDistribution(mockBookings)
      
      distribution.forEach(item => {
        expect(item.bookings).toBeGreaterThanOrEqual(0)
        expect(item.covers).toBeGreaterThanOrEqual(0)
      })
    })
  })

  describe('getAverageCoversMetrics', () => {
    it('should calculate average covers per booking', () => {
      const metrics = getAverageCoversMetrics(mockBookings)
      
      expect(metrics.avgPerBooking).toBeGreaterThan(0)
      expect(metrics.totalCovers).toBeGreaterThan(0)
    })

    it('should return zeros for empty bookings', () => {
      const metrics = getAverageCoversMetrics([])
      
      expect(metrics.avgPerBooking).toBe(0)
      expect(metrics.avgPerDay).toBe(0)
      expect(metrics.avgPerWeek).toBe(0)
      expect(metrics.totalCovers).toBe(0)
    })

    it('should calculate daily and weekly averages', () => {
      const completedBookings = mockBookings.map(b => ({ ...b, status: 'completed' }))
      const metrics = getAverageCoversMetrics(completedBookings)
      
      expect(metrics.avgPerDay).toBeGreaterThanOrEqual(0)
      expect(metrics.avgPerWeek).toBeGreaterThanOrEqual(0)
      // Use toBeCloseTo for floating point comparison due to rounding
      expect(metrics.avgPerWeek).toBeCloseTo(metrics.avgPerDay * 7, 0)
    })
  })
})
