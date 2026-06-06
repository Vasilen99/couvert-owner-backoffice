import { Card } from '@/shared/components/ui/card'
import { Skeleton } from '@/shared/components/ui/skeleton'

export default function InsightsLoading() {
  return (
    <>
      {/* Header Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-10 w-64 bg-slate-200/50" />
        <Skeleton className="h-6 w-96 bg-slate-200/50" />
      </div>

      {/* Key Metrics Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32 bg-slate-200/50" />
                  <Skeleton className="h-9 w-24 bg-slate-200/50" />
                </div>
                <Skeleton className="h-12 w-12 rounded-lg bg-slate-200/50" />
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 2 }).map((_, i) => (
            <Card key={i} className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
              <div className="space-y-4">
                <div>
                  <Skeleton className="h-6 w-48 bg-slate-200/50 mb-2" />
                  <Skeleton className="h-4 w-64 bg-slate-200/50" />
                </div>
                <Skeleton className="h-[300px] w-full bg-slate-200/50 rounded-lg" />
              </div>
            </Card>
          ))}
        </div>

        {/* More Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
              <div className="space-y-4">
                <div>
                  <Skeleton className="h-6 w-48 bg-slate-200/50 mb-2" />
                  <Skeleton className="h-4 w-64 bg-slate-200/50" />
                </div>
                <Skeleton className="h-[300px] w-full bg-slate-200/50 rounded-lg" />
              </div>
            </Card>
          ))}
        </div>

        {/* Reviews Section Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-8 w-48 bg-slate-200/50" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Array.from({ length: 2 }).map((_, i) => (
              <Card key={i} className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
                <div className="space-y-4">
                  <div>
                    <Skeleton className="h-6 w-48 bg-slate-200/50 mb-2" />
                    <Skeleton className="h-4 w-64 bg-slate-200/50" />
                  </div>
                <Skeleton className="h-[300px] w-full bg-slate-200/50 rounded-lg" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
