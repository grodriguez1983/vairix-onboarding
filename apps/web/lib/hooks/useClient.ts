'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Client } from '@vairix/types'
import { getClient } from '../api'

export function useClient(id: string) {
  const [client, setClient] = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchClient = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await getClient(id)
      setClient(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch client')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchClient()
  }, [fetchClient])

  return {
    client,
    loading,
    error,
    refetch: fetchClient,
  }
}
