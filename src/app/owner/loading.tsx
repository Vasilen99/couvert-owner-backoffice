import { Skeleton } from '@/shared/components/ui/skeleton'
import { Card } from '@/shared/components/ui/card'

export default function OwnerDashboardLoading() {
  return (
    <>
      {/* Header skeleton */}
      <div className="space-y-3">
        <Skeleton className="h-14 w-80 bg-linear-to-r from-slate-200 to-slate-100" />
        <Skeleton className="h-6 w-60 bg-slate-100" />
        <Skeleton className="h-4 w-96 bg-slate-100" />
      </div>

      {/* KPI cards skeleton */}
      <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-1 w-1 rounded-full" />
            <Skeleton className="h-8 w-40 bg-slate-100" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-6 border-slate-200 bg-white/80 backdrop-blur-sm animate-pulse">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-24 bg-slate-200" />
                    <Skeleton className="h-8 w-16 bg-slate-200" />
                    <Skeleton className="h-3 w-32 bg-slate-100" />
                  </div>
                  <Skeleton className="h-11 w-11 rounded-xl bg-linear-to-br from-indigo-200 to-purple-200" />
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Secondary metrics skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-6 border-slate-200 bg-white/80 backdrop-blur-sm animate-pulse">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-28 bg-slate-200" />
                  <Skeleton className="h-8 w-20 bg-slate-200" />
                  <Skeleton className="h-3 w-36 bg-slate-100" />
                </div>
                <Skeleton className="h-11 w-11 rounded-xl bg-linear-to-br from-indigo-200 to-purple-200" />
              </div>
            </Card>
          ))}
        </div>

        {/* Insights skeleton */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-1 w-1 rounded-full" />
            <Skeleton className="h-8 w-48 bg-slate-100" />
          </div>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <Card key={i} className="p-4 animate-pulse bg-slate-50 border-slate-200">
                <div className="flex items-start gap-3">
                  <Skeleton className="h-5 w-5 rounded-full" />
                  <Skeleton className="h-4 flex-1 bg-slate-200" />
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Table skeleton */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-1 w-1 rounded-full" />
            <Skeleton className="h-8 w-48 bg-slate-100" />
        </div>
        <Card className="p-6 border-slate-200 bg-white/80 backdrop-blur-sm">
          <div className="space-y-4">
            <Skeleton className="h-10 w-full bg-slate-100" />
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-16 w-full bg-slate-50" />
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}
