'use client'

import { useState, useMemo } from 'react'
import { Booking } from '../types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table'
import { Button } from '@/shared/components/ui/button'
import { BookingStatusBadge } from './booking-status-badge'
import { BookingFilters, type BookingFilters as BookingFiltersType } from './booking-filters'
import { EmptyState } from '@/shared/components/empty-state'
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'
import { Badge } from '@/shared/components/ui/badge'

interface BookingTableInteractiveProps {
  bookings: Booking[]
  diners?: Map<string, { fullName: string; email: string }>
  itemsPerPage?: number
}

type SortField = 'reservedFor' | 'dinerId' | 'partySize' | 'status' | 'id'
type SortDirection = 'asc' | 'desc' | null

export function BookingTableInteractive({ 
  bookings, 
  diners,
  itemsPerPage = 25 
}: BookingTableInteractiveProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [sortField, setSortField] = useState<SortField>('reservedFor')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [filters, setFilters] = useState<BookingFiltersType>({
    search: '',
    status: '',
    channel: '',
    dateFrom: '',
    dateTo: '',
    isNewGuest: '',
  })

  // Filter bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      // Search filter (ID or guest name)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const guestName = diners?.get(booking.dinerId)?.fullName?.toLowerCase() || ''
        const bookingId = booking.id.toLowerCase()
        if (!guestName.includes(searchLower) && !bookingId.includes(searchLower)) {
          return false
        }
      }

      // Status filter
      if (filters.status && filters.status !== 'all') {
        if (booking.status?.toLowerCase() !== filters.status.toLowerCase()) {
          return false
        }
      }

      // Channel filter
      if (filters.channel && filters.channel !== 'all') {
        if (booking.channel !== filters.channel) {
          return false
        }
      }

      // Date range filter
      if (filters.dateFrom && booking.reservedFor) {
        const bookingDate = new Date(booking.reservedFor)
        const fromDate = new Date(filters.dateFrom)
        if (bookingDate < fromDate) {
          return false
        }
      }

      if (filters.dateTo && booking.reservedFor) {
        const bookingDate = new Date(booking.reservedFor)
        const toDate = new Date(filters.dateTo)
        toDate.setHours(23, 59, 59, 999) // End of day
        if (bookingDate > toDate) {
          return false
        }
      }

      // New guest filter
      if (filters.isNewGuest && filters.isNewGuest !== 'all') {
        const isNew = filters.isNewGuest === 'true'
        if (booking.isNewGuest !== isNew) {
          return false
        }
      }

      return true
    })
  }, [bookings, filters, diners])

  // Sort bookings
  const sortedBookings = useMemo(() => {
    if (!sortDirection) return filteredBookings

    return [...filteredBookings].sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (sortField) {
        case 'reservedFor':
          aValue = a.reservedFor ? new Date(a.reservedFor).getTime() : 0
          bValue = b.reservedFor ? new Date(b.reservedFor).getTime() : 0
          break
        case 'dinerId':
          aValue = diners?.get(a.dinerId)?.fullName?.toLowerCase() || ''
          bValue = diners?.get(b.dinerId)?.fullName?.toLowerCase() || ''
          break
        case 'partySize':
          aValue = a.partySize ?? 0
          bValue = b.partySize ?? 0
          break
        case 'status':
          aValue = a.status?.toLowerCase() || ''
          bValue = b.status?.toLowerCase() || ''
          break
        case 'id':
          aValue = a.id
          bValue = b.id
          break
        default:
          return 0
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }, [filteredBookings, sortField, sortDirection, diners])

  // Pagination
  const totalPages = Math.ceil(sortedBookings.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentBookings = sortedBookings.slice(startIndex, endIndex)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === 'asc') {
        setSortDirection('desc')
      } else if (sortDirection === 'desc') {
        setSortDirection(null)
        setSortField('reservedFor')
      } else {
        setSortDirection('asc')
      }
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
    setCurrentPage(1) // Reset to first page when sorting changes
  }

  const handleFiltersChange = (newFilters: BookingFiltersType) => {
    setFilters(newFilters)
    setCurrentPage(1) // Reset to first page when filters change
  }

  const handleResetFilters = () => {
    setFilters({
      search: '',
      status: '',
      channel: '',
      dateFrom: '',
      dateTo: '',
      isNewGuest: '',
    })
    setCurrentPage(1)
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field || !sortDirection) {
      return <ArrowUpDown className="h-4 w-4 ml-1 opacity-40" />
    }
    return sortDirection === 'asc' 
      ? <ArrowUp className="h-4 w-4 ml-1 text-indigo-600" />
      : <ArrowDown className="h-4 w-4 ml-1 text-indigo-600" />
  }

  if (bookings.length === 0) {
    return (
      <>
        <BookingFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onReset={handleResetFilters}
        />
        <EmptyState
          title="No bookings found"
          description="There are no bookings to display at this time."
          icon={<Calendar className="h-6 w-6 text-muted-foreground" />}
        />
      </>
    )
  }

  if (filteredBookings.length === 0) {
    return (
      <>
        <BookingFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onReset={handleResetFilters}
        />
        <EmptyState
          title="No bookings match your filters"
          description="Try adjusting your filters to see more results."
          icon={<Calendar className="h-6 w-6 text-muted-foreground" />}
        />
      </>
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
    <div className="space-y-4">
      {/* Filters */}
      <BookingFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onReset={handleResetFilters}
      />

      {/* Table */}
      <div className="rounded-xl border border-slate-200 overflow-hidden bg-white/80 backdrop-blur-sm shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50">
              <TableHead 
                className="font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center">
                  ID
                  {getSortIcon('id')}
                </div>
              </TableHead>
              <TableHead 
                className="font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => handleSort('reservedFor')}
              >
                <div className="flex items-center">
                  Date & Time
                  {getSortIcon('reservedFor')}
                </div>
              </TableHead>
              <TableHead 
                className="font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => handleSort('dinerId')}
              >
                <div className="flex items-center">
                  Guest
                  {getSortIcon('dinerId')}
                </div>
              </TableHead>
              <TableHead 
                className="text-center font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => handleSort('partySize')}
              >
                <div className="flex items-center justify-center">
                  Covers
                  {getSortIcon('partySize')}
                </div>
              </TableHead>
              <TableHead 
                className="font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center">
                  Status
                  {getSortIcon('status')}
                </div>
              </TableHead>
              <TableHead className="font-semibold text-slate-700">Source</TableHead>
              <TableHead className="font-semibold text-slate-700">Special Request</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentBookings.map((booking) => (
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

      {/* Pagination Controls */}
      <div className="flex items-center justify-between px-2">
        <div className="text-sm text-slate-600">
          Showing <span className="font-medium text-slate-900">{startIndex + 1}</span> to{' '}
          <span className="font-medium text-slate-900">{Math.min(endIndex, sortedBookings.length)}</span> of{' '}
          <span className="font-medium text-slate-900">{sortedBookings.length}</span> bookings
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="h-8 w-8 p-0"
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                  className="h-8 w-8 p-0"
                >
                  {pageNum}
                </Button>
              )
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="h-8 w-8 p-0"
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="text-sm text-slate-600">
          Page <span className="font-medium text-slate-900">{currentPage}</span> of{' '}
          <span className="font-medium text-slate-900">{totalPages}</span>
        </div>
      </div>
    </div>
  )
}
