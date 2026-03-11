'use client'

import { useState, useEffect } from 'react'
import type { ClientStatus } from '@vairix/types'
import { STATUS_LABELS, STATUS_COLORS } from '@vairix/constants'
import { Badge } from '@vairix/ui'
import { getClientStats } from '@/lib/api'

export function StatsBar() {
  const [stats, setStats] = useState<Record<ClientStatus, number> | null>(null)

  useEffect(() => {
    getClientStats().then(setStats).catch(console.error)
  }, [])

  if (!stats) return null

  const total = Object.values(stats).reduce((sum, count) => sum + count, 0)

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <p className="text-sm text-gray-500">Total Clients</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{total}</p>
      </div>
      {(Object.entries(stats) as [ClientStatus, number][]).map(([status, count]) => (
        <div key={status} className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">{STATUS_LABELS[status]}</p>
            <Badge label={String(count)} colorClasses={STATUS_COLORS[status]} />
          </div>
          <p className="mt-1 text-2xl font-bold text-gray-900">{count}</p>
        </div>
      ))}
    </div>
  )
}
