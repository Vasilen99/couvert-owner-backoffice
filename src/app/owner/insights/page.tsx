import { getBookingsByRestaurantId } from '@/shared/api/bookings'
import { getReviewsByRestaurantId } from '@/shared/api/reviews'
import {
  getBookingsTrendData,
  getStatusDistribution,
  getChannelDistribution,
  getPartySizeDistribution,
  getHourlyDistribution,
  getDayOfWeekDistribution,
  getRatingDistribution,
  getReviewsTrendData,
  getAverageCoversMetrics,
} from '@/features/insights/lib/chart-data-selectors'
import {
  BookingsTrendChart,
  StatusDistributionChart,
  ChannelDistributionChart,
  PartySizeChart,
  HourlyDistributionChart,
  DayOfWeekChart,
  RatingDistributionChart,
  ReviewsTrendChart,
} from '@/features/insights/components/insight-charts'
import { Card } from '@/shared/components/ui/card'
import { Users, TrendingUp, Calendar, Star } from 'lucide-react'

export default async function InsightsPage() {
  const restaurantId = process.env.NEXT_PUBLIC_RESTAURANT_ID!
  
  // Fetch data
  const bookings = await getBookingsByRestaurantId(restaurantId)
  const reviews = await getReviewsByRestaurantId(restaurantId)

  // Calculate chart data
  const trendData = getBookingsTrendData(bookings)
  const statusData = getStatusDistribution(bookings)
  const channelData = getChannelDistribution(bookings)
  const partySizeData = getPartySizeDistribution(bookings)
  const hourlyData = getHourlyDistribution(bookings)
  const dayOfWeekData = getDayOfWeekDistribution(bookings)
  const ratingData = getRatingDistribution(reviews)
  const reviewsTrendData = getReviewsTrendData(reviews)
  const coversMetrics = getAverageCoversMetrics(bookings)

  return (
    <>
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Business Insights
        </h1>
        <p className="text-slate-600">
          Understand how your restaurant is performing across different metrics
        </p>
      </div>

      {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Total Covers</p>
                <p className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {coversMetrics.totalCovers.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-linear-to-r from-indigo-500 to-purple-600">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Avg Covers/Booking</p>
                <p className="text-3xl font-bold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  {coversMetrics.avgPerBooking.toFixed(1)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-linear-to-r from-blue-500 to-cyan-600">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Avg Covers/Day</p>
                <p className="text-3xl font-bold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {coversMetrics.avgPerDay.toFixed(1)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-linear-to-r from-emerald-500 to-teal-600">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Avg Covers/Week</p>
                <p className="text-3xl font-bold bg-linear-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {coversMetrics.avgPerWeek.toFixed(1)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-linear-to-r from-amber-500 to-orange-600">
                <Star className="h-6 w-6 text-white" />
              </div>
            </div>
          </Card>
        </div>

        {/* Booking Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BookingsTrendChart data={trendData} />
          <DayOfWeekChart data={dayOfWeekData} />
        </div>

        {/* Distributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StatusDistributionChart data={statusData} />
          <ChannelDistributionChart data={channelData} />
        </div>

        {/* Booking Patterns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HourlyDistributionChart data={hourlyData} />
          <PartySizeChart data={partySizeData} />
        </div>

        {/* Reviews Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Review Analytics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ReviewsTrendChart data={reviewsTrendData} />
          <RatingDistributionChart data={ratingData} />
        </div>
      </div>
    </>
  )
}
