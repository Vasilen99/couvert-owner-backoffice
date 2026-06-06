'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Card } from '@/shared/components/ui/card'
import { Search, Filter, X } from 'lucide-react'

export interface BookingFilters {
  search: string
  status: string
  channel: string
  dateFrom: string
  dateTo: string
  isNewGuest: string
}

interface BookingFiltersProps {
  filters: BookingFilters
  onFiltersChange: (filters: BookingFilters) => void
  onReset: () => void
}

export function BookingFilters({
  filters,
  onFiltersChange,
  onReset,
}: BookingFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const hasActiveFilters = Object.values(filters).some((value) => value !== '')

  const handleChange = (key: keyof BookingFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <Card className="p-4 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        {/* Search Bar - Always Visible */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search by booking ID or guest name..."
              value={filters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              className="pl-10 bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-400"
            />
          </div>
          <Button
            variant={isExpanded ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className={isExpanded ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {hasActiveFilters && !isExpanded && (
              <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-indigo-600 rounded-full">
                {Object.values(filters).filter((v) => v !== '').length}
              </span>
            )}
          </Button>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="text-slate-600 hover:text-slate-900"
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>

        {/* Expandable Filters */}
        {isExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
            {/* Status Filter */}
            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-medium text-slate-700">
                Status
              </Label>
              <Select
                value={filters.status}
                onValueChange={(value) => handleChange('status', value || '')}
              >
                <SelectTrigger id="status" className="bg-white border-slate-200">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="seated">Seated</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="no_show">No Show</SelectItem>
                  <SelectItem value="walked_in">Walk-in</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Channel Filter */}
            <div className="space-y-2">
              <Label htmlFor="channel" className="text-sm font-medium text-slate-700">
                Source
              </Label>
              <Select
                value={filters.channel}
                onValueChange={(value) => handleChange('channel', value || '')}
              >
                <SelectTrigger id="channel" className="bg-white border-slate-200">
                  <SelectValue placeholder="All sources" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All sources</SelectItem>
                  <SelectItem value="couvert_web">Web</SelectItem>
                  <SelectItem value="couvert_app">App</SelectItem>
                  <SelectItem value="restaurant_widget">Widget</SelectItem>
                  <SelectItem value="phone">Phone</SelectItem>
                  <SelectItem value="walk_in">Walk-in</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date From */}
            <div className="space-y-2">
              <Label htmlFor="dateFrom" className="text-sm font-medium text-slate-700">
                From Date
              </Label>
              <Input
                id="dateFrom"
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleChange('dateFrom', e.target.value)}
                className="bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-400"
              />
            </div>

            {/* Date To */}
            <div className="space-y-2">
              <Label htmlFor="dateTo" className="text-sm font-medium text-slate-700">
                To Date
              </Label>
              <Input
                id="dateTo"
                type="date"
                value={filters.dateTo}
                onChange={(e) => handleChange('dateTo', e.target.value)}
                className="bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-400"
              />
            </div>

            {/* New Guest Filter */}
            <div className="space-y-2">
              <Label htmlFor="isNewGuest" className="text-sm font-medium text-slate-700">
                Guest Type
              </Label>
              <Select
                value={filters.isNewGuest}
                onValueChange={(value) => handleChange('isNewGuest', value || '')}
              >
                <SelectTrigger id="isNewGuest" className="bg-white border-slate-200">
                  <SelectValue placeholder="All guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All guests</SelectItem>
                  <SelectItem value="true">New guests only</SelectItem>
                  <SelectItem value="false">Returning guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
