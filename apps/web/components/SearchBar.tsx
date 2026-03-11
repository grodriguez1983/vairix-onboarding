'use client'

// TODO: Exercise task 2 — Implement SearchBar
//
// This component adds text search to the client list.
//
// Requirements:
// - Accept an `onSearch` callback prop that receives a Partial<ClientFilters>
// - Use the `search` field from ClientFilters (from @vairix/types) — do NOT create a new type
// - Include a text input with placeholder "Search clients..."
// - Debounce the search input (300ms) before calling onSearch
// - Call onSearch({ search: value }) with the trimmed input value
// - Include a clear button that resets the input and calls onSearch({ search: undefined })
//
// Before implementing: read packages/types/filters.ts, apps/web/lib/hooks/useClients.ts

import type { ClientFilters } from '@vairix/types'

interface SearchBarProps {
  onSearch: (filters: Partial<ClientFilters>) => void
}

export function SearchBar({ onSearch }: SearchBarProps) {
  // TODO: Exercise task 2 — Replace this stub with the full implementation
  return (
    <div className="rounded-md border border-gray-300 bg-white px-3 py-2">
      <input
        type="text"
        placeholder="Search clients... (not implemented)"
        disabled
        className="w-full text-sm text-gray-400 outline-none cursor-not-allowed"
      />
    </div>
  )
}
