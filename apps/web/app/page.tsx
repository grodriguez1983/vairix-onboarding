'use client'

import { StatsBar } from '@/components/StatsBar'
import { ClientList } from '@/components/ClientList'
import { FilterBar } from '@/components/FilterBar'
import { Spinner } from '@vairix/ui'
import { useClients } from '@/lib/hooks/useClients'

export default function DashboardPage() {
  const { clients, loading, error, filters, updateFilters, clearFilters } = useClients()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Overview of client onboarding progress
        </p>
      </div>

      <StatsBar />

      <FilterBar
        filters={filters}
        onFilterChange={updateFilters}
        onClear={clearFilters}
      />

      {loading ? (
        <div className="py-12">
          <Spinner size="lg" />
        </div>
      ) : error ? (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <ClientList clients={clients} />
      )}
    </div>
  )
}
