import { Suspense } from 'react'
import { RESTAURANT_ID } from '@/shared/api/client'
import { getRestaurantById } from '@/shared/api/restaurants'
import { getBookingsByRestaurantId } from '@/shared/api/bookings'
import { getReviewsByRestaurantId } from '@/shared/api/reviews'
import { getDinersByIds } from '@/shared/api/diners'
import { StatCard } from '@/shared/components/stat-card'
import { BookingTableInteractive } from '@/features/bookings/components/booking-table-interactive'
import { OwnerInsights } from '@/features/insights/components/owner-insights'
import {
  getTotalBookings,
  getTotalCovers,
  getUpcomingBookings,
  getTodaysBookings,
  getCompletedBookings,
  getCancelledBookings,
} from '@/features/bookings/lib/booking-selectors'
import { getAverageRating } from '@/features/reviews/lib/review-selectors'
import {
  Calendar,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Star,
  TrendingUp,
  CalendarDays,
} from 'lucide-react'
import OwnerDashboardLoading from './loading'

export default async function OwnerDashboardPage() {
  return (
    <Suspense fallback={<OwnerDashboardLoading />}>
      <DashboardContent restaurantId={RESTAURANT_ID} />
    </Suspense>
  )
}

async function DashboardContent({ restaurantId }: { restaurantId: string }) {
  // Fetch all data in parallel
  const [restaurant, bookings, reviews] = await Promise.all([
    getRestaurantById(restaurantId),
    getBookingsByRestaurantId(restaurantId),
    getReviewsByRestaurantId(restaurantId),
  ])

  // Fetch diner data for all unique diner IDs
  const uniqueDinerIds = [...new Set(bookings.map((b) => b.dinerId))]
  const dinersArray = await getDinersByIds(uniqueDinerIds)
  const dinersMap = new Map(
    dinersArray.map((diner) => [
      diner.id,
      {
        fullName: diner.fullName,
        email: diner.email,
      },
    ])
  )

  // Calculate metrics
  const totalBookings = getTotalBookings(bookings)
  const totalCovers = getTotalCovers(bookings)
  const upcomingBookings = getUpcomingBookings(bookings)
  const todaysBookings = getTodaysBookings(bookings)
  const completedBookings = getCompletedBookings(bookings)
  const cancelledBookings = getCancelledBookings(bookings)
  const avgRating = reviews.length > 0 ? getAverageRating(reviews) : null

  return (
    <div className="space-y-8">
      {/* Restaurant Header */}
      <header className="space-y-3">
        <div>
          <h1 className="text-5xl font-bold tracking-tight bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {restaurant.name}
          </h1>
          <p className="text-lg text-slate-600 mt-2 font-medium">
            {restaurant.cuisine} · {restaurant.zone}
          </p>
        </div>
        <p className="text-sm text-slate-500 flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            Owner Back Office
          </span>
          Manage bookings and track how Couvert helps your business
        </p>
      </header>

      {/* KPI Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-1 w-1 rounded-full bg-indigo-600"></div>
          <h2 className="text-2xl font-bold text-slate-800">Key Metrics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Bookings"
            value={totalBookings}
            icon={Calendar}
            description="All time bookings"
          />
          <StatCard
            title="Total Covers"
            value={totalCovers}
            icon={Users}
            description="Total guests served"
          />
          <StatCard
            title="Upcoming"
            value={upcomingBookings.length}
            icon={Clock}
            description="Future reservations"
          />
          <StatCard
            title="Today"
            value={todaysBookings.length}
            icon={CalendarDays}
            description="Bookings for today"
          />
        </div>
      </section>

      {/* Secondary Metrics */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Completed"
            value={completedBookings.length}
            icon={CheckCircle}
            description="Successfully served"
          />
          <StatCard
            title="Cancelled / No-Show"
            value={cancelledBookings.length}
            icon={XCircle}
            description="Did not complete"
          />
          {avgRating !== null && (
            <StatCard
              title="Average Rating"
              value={avgRating.toFixed(1)}
              icon={Star}
              description={`Based on ${reviews.length} reviews`}
            />
          )}
          <StatCard
            title="Reviews"
            value={reviews.length}
            icon={TrendingUp}
            description="Total reviews received"
          />
        </div>
      </section>

      {/* Insights Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-1 w-1 rounded-full bg-amber-600"></div>
          <h2 className="text-2xl font-bold text-slate-800">Attention Needed</h2>
        </div>
        <OwnerInsights bookings={bookings} reviews={reviews} />
      </section>

      {/* Bookings Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-1 w-1 rounded-full bg-indigo-600"></div>
          <h2 className="text-2xl font-bold text-slate-800">All Bookings</h2>
        </div>
        <BookingTableInteractive bookings={bookings} diners={dinersMap} />
      </section>
    </div>
  )
}
