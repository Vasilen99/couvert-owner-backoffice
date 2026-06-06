'use client'

import { Card } from '@/shared/components/ui/card'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'

interface BookingsTrendChartProps {
  data: Array<{
    date: string
    bookings: number
    completed: number
    cancelled: number
    covers: number
  }>
}

export function BookingsTrendChart({ data }: BookingsTrendChartProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Bookings Trend (Last 30 Days)</h3>
          <p className="text-sm text-slate-600">Track your booking volume over time</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="bookings"
              name="Total Bookings"
              stroke="#6366f1"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorBookings)"
            />
            <Area
              type="monotone"
              dataKey="completed"
              name="Completed"
              stroke="#10b981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorCompleted)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface StatusDistributionChartProps {
  data: Array<{
    name: string
    value: number
    fill: string
  }>
}

export function StatusDistributionChart({ data }: StatusDistributionChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Booking Status Distribution</h3>
          <p className="text-sm text-slate-600">See how bookings are distributed by status</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value) => [
                `${value} bookings (${(((value as number) / total) * 100).toFixed(1)}%)`,
                '',
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface DayOfWeekChartProps {
  data: Array<{
    day: string
    shortDay: string
    bookings: number
    covers: number
  }>
}

export function DayOfWeekChart({ data }: DayOfWeekChartProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Performance by Day of Week</h3>
          <p className="text-sm text-slate-600">Identify your busiest days</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="shortDay" 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Legend />
            <Bar dataKey="bookings" name="Bookings" fill="#6366f1" radius={[8, 8, 0, 0]} />
            <Bar dataKey="covers" name="Covers" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface HourlyDistributionChartProps {
  data: Array<{
    hour: string
    bookings: number
  }>
}

export function HourlyDistributionChart({ data }: HourlyDistributionChartProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Peak Booking Hours</h3>
          <p className="text-sm text-slate-600">Optimize staffing for busy times</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="hour" 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar 
              dataKey="bookings" 
              name="Bookings"
              fill="#10b981"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface ChannelDistributionChartProps {
  data: Array<{
    name: string
    value: number
  }>
}

export function ChannelDistributionChart({ data }: ChannelDistributionChartProps) {
  const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4']
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Booking Sources</h3>
          <p className="text-sm text-slate-600">Where your bookings come from</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name} (${((value / total) * 100).toFixed(0)}%)`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value) => [
                `${value} bookings (${(((value as number) / total) * 100).toFixed(1)}%)`,
                '',
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface RatingDistributionChartProps {
  data: Array<{
    rating: string
    count: number
  }>
}

export function RatingDistributionChart({ data }: RatingDistributionChartProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Rating Distribution</h3>
          <p className="text-sm text-slate-600">How guests rate your restaurant</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              type="number"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              dataKey="rating"
              type="category"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              width={60}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar 
              dataKey="count" 
              name="Reviews"
              fill="#f59e0b"
              radius={[0, 8, 8, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface ReviewsTrendChartProps {
  data: Array<{
    month: string
    reviews: number
    avgRating: number
  }>
}

export function ReviewsTrendChart({ data }: ReviewsTrendChartProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Reviews Over Time</h3>
          <p className="text-sm text-slate-600">Track review volume and ratings</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="month" 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              yAxisId="left"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              domain={[0, 5]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="reviews"
              name="Review Count"
              stroke="#6366f1"
              strokeWidth={2}
              dot={{ fill: '#6366f1', r: 4 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="avgRating"
              name="Avg Rating"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: '#f59e0b', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

interface PartySizeChartProps {
  data: Array<{
    size: string
    bookings: number
  }>
}

export function PartySizeChart({ data }: PartySizeChartProps) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm border-slate-200">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Party Size Distribution</h3>
          <p className="text-sm text-slate-600">Understand your typical group sizes</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="size" 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              label={{ value: 'Party Size', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Bar 
              dataKey="bookings" 
              name="Bookings"
              fill="#8b5cf6"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
