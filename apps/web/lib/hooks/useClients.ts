'use client'

import { useState, useEffect, useCallback } from 'react'
import type { ClientSummary, ClientFilters, PaginationParams, PaginatedResponse } from '@vairix/types'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '@vairix/constants'
import { getClients } from '../api'

export function useClients() {
  const [data, setData] = useState<PaginatedResponse<ClientSummary> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<ClientFilters>({})
  const [pagination, setPagination] = useState<PaginationParams>({
    page: DEFAULT_PAGE,
    limit: DEFAULT_PAGE_SIZE,
  })

  const fetchClients = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await getClients(filters, pagination)
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch clients')
    } finally {
      setLoading(false)
    }
  }, [filters, pagination])

  useEffect(() => {
    fetchClients()
  }, [fetchClients])

  const updateFilters = useCallback((newFilters: Partial<ClientFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
    setPagination((prev) => ({ ...prev, page: DEFAULT_PAGE }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({})
    setPagination((prev) => ({ ...prev, page: DEFAULT_PAGE }))
  }, [])

  const goToPage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }))
  }, [])

  return {
    clients: data?.data ?? [],
    total: data?.total ?? 0,
    totalPages: data?.totalPages ?? 0,
    page: pagination.page,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
    goToPage,
    refetch: fetchClients,
  }
}
