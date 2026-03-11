'use client'

import { ClientList } from '@/components/ClientList'
import { FilterBar } from '@/components/FilterBar'
import { SearchBar } from '@/components/SearchBar'
import { Spinner } from '@vairix/ui'
import { useClients } from '@/lib/hooks/useClients'

export default function ClientsPage() {
  const {
    clients,
    total,
    totalPages,
    page,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
    goToPage,
  } = useClients()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage all client onboarding processes
        </p>
      </div>

      <div className="space-y-3">
        <SearchBar onSearch={updateFilters} />
        <FilterBar
          filters={filters}
          onFilterChange={updateFilters}
          onClear={clearFilters}
        />
      </div>

      {loading ? (
        <div className="py-12">
          <Spinner size="lg" />
        </div>
      ) : error ? (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <>
          <div className="text-sm text-gray-500">
            Showing {clients.length} of {total} clients
          </div>
          <ClientList clients={clients} />
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={page <= 1}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => goToPage(page + 1)}
                disabled={page >= totalPages}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
