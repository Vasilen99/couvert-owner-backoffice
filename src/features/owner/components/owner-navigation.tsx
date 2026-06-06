'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, BarChart3 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'

export function OwnerNavigation() {
  const pathname = usePathname()
  
  const links = [
    {
      href: '/owner',
      label: 'Dashboard',
      icon: LayoutDashboard,
      active: pathname === '/owner',
    },
    {
      href: '/owner/insights',
      label: 'Insights',
      icon: BarChart3,
      active: pathname === '/owner/insights',
    },
  ]
  
  return (
    <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="px-8 py-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-linear-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-semibold text-slate-900">Couvert</span>
          </div>
          
          <div className="flex items-center gap-1">
            {links.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                    link.active
                      ? 'bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
