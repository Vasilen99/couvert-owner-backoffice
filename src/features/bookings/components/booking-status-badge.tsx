import { Badge } from '@/shared/components/ui/badge'
import { cn } from '@/shared/lib/utils'

interface BookingStatusBadgeProps {
  status: string | null | undefined
  className?: string
}

export function BookingStatusBadge({
  status,
  className,
}: BookingStatusBadgeProps) {
  if (!status) {
    return (
      <Badge variant="outline" className={cn('border-slate-300 text-slate-600', className)}>
        Unknown
      </Badge>
    )
  }

  const normalizedStatus = status.toLowerCase()

  const variants: Record<
    string,
    { className: string; label: string }
  > = {
    pending: { 
      className: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200', 
      label: 'Pending' 
    },
    confirmed: { 
      className: 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200', 
      label: 'Confirmed' 
    },
    seated: { 
      className: 'bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200', 
      label: 'Seated' 
    },
    completed: { 
      className: 'bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200', 
      label: 'Completed' 
    },
    cancelled: { 
      className: 'bg-rose-100 text-rose-700 border-rose-200 hover:bg-rose-200', 
      label: 'Cancelled' 
    },
    no_show: { 
      className: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-200', 
      label: 'No Show' 
    },
    walked_in: { 
      className: 'bg-cyan-100 text-cyan-700 border-cyan-200 hover:bg-cyan-200', 
      label: 'Walk-in' 
    },
  }

  const config = variants[normalizedStatus] || {
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    label: status,
  }

  return (
    <Badge 
      variant="outline" 
      className={cn(
        'capitalize font-medium transition-colors duration-150',
        config.className,
        className
      )}
    >
      {config.label}
    </Badge>
  )
}
