'use client'

import { useEffect } from 'react'
import { ErrorState } from '@/shared/components/error-state'

export default function OwnerDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Owner dashboard error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <ErrorState
        title="Failed to load dashboard"
        message="We could not load your dashboard data. This might be a temporary issue. Please try again."
        onRetry={reset}
      />
    </div>
  )
}
