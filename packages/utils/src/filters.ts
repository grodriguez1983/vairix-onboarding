import type { ClientSummary, ClientFilters, PaginationParams, PaginatedResponse } from '@vairix/types'

export function applyClientFilters(
  clients: ClientSummary[],
  filters: ClientFilters,
): ClientSummary[] {
  return clients.filter((client) => {
    if (filters.status && client.status !== filters.status) return false
    if (filters.priority && client.priority !== filters.priority) return false
    if (filters.stage && client.currentStage !== filters.stage) return false
    if (filters.assignedTo && client.assignedTo !== filters.assignedTo) return false
    if (filters.search) {
      const search = filters.search.toLowerCase()
      const matchesName = client.name.toLowerCase().includes(search)
      const matchesCompany = client.company.toLowerCase().includes(search)
      if (!matchesName && !matchesCompany) return false
    }
    return true
  })
}

export function applySorting(
  clients: ClientSummary[],
  sortBy: string,
  order: 'asc' | 'desc',
): ClientSummary[] {
  const sorted = [...clients].sort((a, b) => {
    const aVal = a[sortBy as keyof ClientSummary] ?? ''
    const bVal = b[sortBy as keyof ClientSummary] ?? ''
    if (aVal < bVal) return -1
    if (aVal > bVal) return 1
    return 0
  })
  return order === 'desc' ? sorted.reverse() : sorted
}

export function applyPagination<T>(
  items: T[],
  params: PaginationParams,
): PaginatedResponse<T> {
  const { page, limit } = params
  const total = items.length
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit
  const data = items.slice(start, start + limit)

  return {
    data,
    total,
    page,
    limit,
    totalPages,
  }
}
