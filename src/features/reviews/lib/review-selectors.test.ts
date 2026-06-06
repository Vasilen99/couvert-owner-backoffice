import { describe, it, expect } from 'vitest'
import {
  getAverageRating,
  getTotalReviews,
  getRecommendationRate,
} from '@/features/reviews/lib/review-selectors'
import { mockReviews, mockHighRatedReview, mockLowRatedReview } from '@/test/fixtures/reviews'

describe('Review Selectors', () => {
  describe('getTotalReviews', () => {
    it('should count total reviews correctly', () => {
      expect(getTotalReviews(mockReviews)).toBe(3)
      expect(getTotalReviews([])).toBe(0)
    })
  })

  describe('getAverageRating', () => {
    it('should calculate average rating correctly', () => {
      // (5 + 4 + 3) / 3 = 4
      expect(getAverageRating(mockReviews)).toBe(4)
    })

    it('should handle single review', () => {
      expect(getAverageRating([mockHighRatedReview])).toBe(5)
    })

    it('should return 0 for empty reviews', () => {
      expect(getAverageRating([])).toBe(0)
    })

    it('should round to one decimal place', () => {
      const reviews = [mockHighRatedReview, mockHighRatedReview, mockLowRatedReview]
      // (5 + 5 + 2) / 3 = 4.0
      expect(getAverageRating(reviews)).toBe(4)
    })
  })

  describe('getRecommendationRate', () => {
    it('should calculate recommendation rate correctly', () => {
      // 2 out of 3 recommend = 66.7%
      const rate = getRecommendationRate(mockReviews)
      expect(rate).toBeCloseTo(66.7, 1)
    })

    it('should return 100% when all recommend', () => {
      const allRecommend = [mockHighRatedReview, mockReviews[0], mockReviews[1]]
      expect(getRecommendationRate(allRecommend)).toBe(100)
    })

    it('should return 0% when none recommend', () => {
      const noneRecommend = [mockLowRatedReview, { ...mockReviews[2] }]
      expect(getRecommendationRate(noneRecommend)).toBe(0)
    })

    it('should return 0 for empty reviews', () => {
      expect(getRecommendationRate([])).toBe(0)
    })
  })
})
