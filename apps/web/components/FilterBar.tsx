'use client'

import type { ClientFilters, ClientStatus, Priority, OnboardingStage } from '@vairix/types'
import {
  CLIENT_STATUS,
  PRIORITY_LEVELS,
  ONBOARDING_STAGES,
  STATUS_LABELS,
  PRIORITY_LABELS,
  STAGE_LABELS,
} from '@vairix/constants'

interface FilterBarProps {
  filters: ClientFilters
  onFilterChange: (filters: Partial<ClientFilters>) => void
  onClear: () => void
}

export function FilterBar({ filters, onFilterChange, onClear }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 bg-white p-4">
      <select
        value={filters.status ?? ''}
        onChange={(e) =>
          onFilterChange({ status: (e.target.value || undefined) as ClientStatus | undefined })
        }
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      >
        <option value="">All Statuses</option>
        {Object.values(CLIENT_STATUS).map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status as ClientStatus]}
          </option>
        ))}
      </select>

      <select
        value={filters.priority ?? ''}
        onChange={(e) =>
          onFilterChange({ priority: (e.target.value || undefined) as Priority | undefined })
        }
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      >
        <option value="">All Priorities</option>
        {Object.values(PRIORITY_LEVELS).map((priority) => (
          <option key={priority} value={priority}>
            {PRIORITY_LABELS[priority as Priority]}
          </option>
        ))}
      </select>

      <select
        value={filters.stage ?? ''}
        onChange={(e) =>
          onFilterChange({ stage: (e.target.value || undefined) as OnboardingStage | undefined })
        }
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      >
        <option value="">All Stages</option>
        {Object.values(ONBOARDING_STAGES).map((stage) => (
          <option key={stage} value={stage}>
            {STAGE_LABELS[stage as OnboardingStage]}
          </option>
        ))}
      </select>

      <button
        onClick={onClear}
        className="rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
      >
        Clear filters
      </button>
    </div>
  )
}
