import { OwnerNavigation } from '@/features/owner/components/owner-navigation'

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      <OwnerNavigation />
      <main className="flex-1">
        <div className="container mx-auto py-8 space-y-8 px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  )
}
