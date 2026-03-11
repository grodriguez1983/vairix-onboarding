import type {
  Client,
  ClientSummary,
  ClientStatus,
  ClientFilters,
  PaginationParams,
  PaginatedResponse,
  ApiResponse,
} from '@vairix/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error || 'API request failed')
  }

  const json = await res.json()

  // The response interceptor wraps responses in { success, data }
  // But paginated responses are already structured, so handle both cases
  if (json.success !== undefined && json.data !== undefined) {
    return json.data as T
  }
  return json as T
}

export async function getClients(
  filters: ClientFilters = {},
  pagination: PaginationParams = { page: 1, limit: 10 },
): Promise<PaginatedResponse<ClientSummary>> {
  const params = new URLSearchParams()
  params.set('page', String(pagination.page))
  params.set('limit', String(pagination.limit))

  if (filters.status) params.set('status', filters.status)
  if (filters.priority) params.set('priority', filters.priority)
  if (filters.stage) params.set('stage', filters.stage)
  if (filters.assignedTo) params.set('assignedTo', filters.assignedTo)
  if (filters.search) params.set('search', filters.search)

  return fetchApi<PaginatedResponse<ClientSummary>>(`/clients?${params.toString()}`)
}

export async function getClient(id: string): Promise<Client> {
  return fetchApi<Client>(`/clients/${id}`)
}

export async function getClientStats(): Promise<Record<ClientStatus, number>> {
  return fetchApi<Record<ClientStatus, number>>('/clients/stats')
}

export async function createClient(
  data: Omit<Client, 'id' | 'createdAt' | 'updatedAt' | 'currentStage' | 'completedStages' | 'status'>,
): Promise<Client> {
  return fetchApi<Client>('/clients', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function updateClient(
  id: string,
  data: Partial<Client>,
): Promise<Client> {
  return fetchApi<Client>(`/clients/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export async function advanceClientStage(id: string): Promise<Client> {
  return fetchApi<Client>(`/clients/${id}/stage`, {
    method: 'PATCH',
  })
}

export async function deleteClient(id: string): Promise<void> {
  return fetchApi<void>(`/clients/${id}`, {
    method: 'DELETE',
  })
}
