import type { ClientSummary } from '@vairix/types'
import { EmptyState } from '@vairix/ui'
import { ClientCard } from './ClientCard'

interface ClientListProps {
  clients: ClientSummary[]
}

export function ClientList({ clients }: ClientListProps) {
  if (clients.length === 0) {
    return (
      <EmptyState
        title="No clients found"
        description="Try adjusting your filters or add a new client."
      />
    )
  }

  return (
    <div className="space-y-4">
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </div>
  )
}
