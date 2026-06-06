import { Booking } from '@/features/bookings/types'
import { Review } from '@/features/reviews/types'
import { generateOwnerInsights } from '../lib/insight-selectors'
import { Card } from '@/shared/components/ui/card'
import { AlertCircle, CheckCircle, Info } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

interface OwnerInsightsProps {
  bookings: Booking[]
  reviews: Review[]
}

export function OwnerInsights({ bookings, reviews }: OwnerInsightsProps) {
  const insights = generateOwnerInsights(bookings, reviews)

  if (insights.length === 0) {
    return null
  }

  const getIcon = (type: 'info' | 'warning' | 'success') => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-emerald-600" />
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-amber-600" />
      case 'info':
      default:
        return <Info className="h-5 w-5 text-blue-600" />
    }
  }

  const getBackgroundColor = (type: 'info' | 'warning' | 'success') => {
    switch (type) {
      case 'success':
        return 'bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200 hover:shadow-md'
      case 'warning':
        return 'bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200 hover:shadow-md'
      case 'info':
      default:
        return 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 hover:shadow-md'
    }
  }

  return (
    <div className="space-y-3">
      {insights.map((insight, index) => (
        <Card
          key={index}
          className={cn(
            'p-4 border transition-all duration-200',
            getBackgroundColor(insight.type)
          )}
        >
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">{getIcon(insight.type)}</div>
            <p className="text-sm font-medium text-slate-900 flex-1">
              {insight.message}
            </p>
          </div>
        </Card>
      ))}
    </div>
  )
}
