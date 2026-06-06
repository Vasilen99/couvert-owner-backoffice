import { Booking } from '../types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table'
import { BookingStatusBadge } from './booking-status-badge'
import { EmptyState } from '@/shared/components/empty-state'
import { Calendar } from 'lucide-react'
import { Badge } from '@/shared/components/ui/badge'

interface BookingTableProps {
  bookings: Booking[]
  diners?: Map<string, { fullName: string; email: string }>
}

export function BookingTable({ bookings, diners }: BookingTableProps) {
  if (bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings found"
        description="There are no bookings to display at this time."
        icon={<Calendar className="h-6 w-6 text-muted-foreground" />}
      />
    )
  }

  const formatDateTime = (dateString: string | null | undefined): string => {
    if (!dateString) return '—'
    try {
      const date = new Date(dateString)
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(date)
    } catch {
      return '—'
    }
  }

  const getDinerName = (dinerId: string): string => {
    const diner = diners?.get(dinerId)
    return diner?.fullName || 'Guest'
  }

  const getChannelBadge = (channel: string | null | undefined) => {
    if (!channel) return null
    
    const channelConfig: Record<string, { label: string; className: string }> = {
      couvert_web: { 
        label: 'Web', 
        className: 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200'
      },
      couvert_app: { 
        label: 'App', 
        className: 'bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200'
      },
      restaurant_widget: { 
        label: 'Widget', 
        className: 'bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-200'
      },
      phone: { 
        label: 'Phone', 
        className: 'bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200'
      },
      walk_in: { 
        label: 'Walk-in', 
        className: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200'
      },
    }

    const config = channelConfig[channel] || {
      label: channel,
      className: 'bg-slate-100 text-slate-700 border-slate-200'
    }

    return (
      <Badge variant="outline" className={`text-xs font-medium transition-colors ${config.className}`}>
        {config.label}
      </Badge>
    )
  }

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden bg-white/80 backdrop-blur-sm shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/80 hover:bg-slate-50">
            <TableHead className="font-semibold text-slate-700">ID</TableHead>
            <TableHead className="font-semibold text-slate-700">Date & Time</TableHead>
            <TableHead className="font-semibold text-slate-700">Guest</TableHead>
            <TableHead className="text-center font-semibold text-slate-700">Covers</TableHead>
            <TableHead className="font-semibold text-slate-700">Status</TableHead>
            <TableHead className="font-semibold text-slate-700">Source</TableHead>
            <TableHead className="font-semibold text-slate-700">Special Request</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow 
              key={booking.id}
              className="hover:bg-indigo-50/50 transition-colors duration-150 cursor-pointer group"
            >
              <TableCell className="font-mono text-xs text-slate-600">
                {booking.id}
              </TableCell>
              <TableCell className="whitespace-nowrap text-slate-700 font-medium">
                {formatDateTime(booking.reservedFor)}
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {getDinerName(booking.dinerId)}
                  </span>
                  {booking.isNewGuest && (
                    <Badge variant="secondary" className="text-xs w-fit mt-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                      New Guest
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-center">
                <span className="font-bold text-slate-900 inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 group-hover:bg-indigo-100 transition-colors">
                  {booking.partySize ?? '—'}
                </span>
              </TableCell>
              <TableCell>
                <BookingStatusBadge status={booking.status} />
              </TableCell>
              <TableCell>{getChannelBadge(booking.channel)}</TableCell>
              <TableCell className="max-w-xs truncate text-slate-600">
                {booking.specialRequest || '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
