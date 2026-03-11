'use client'

import { formatDate } from '@vairix/utils'
import { STATUS_LABELS, STATUS_COLORS, PRIORITY_LABELS, PRIORITY_COLORS } from '@vairix/constants'
import { Badge, Avatar, Card, StageTracker, Spinner } from '@vairix/ui'
import { useClient } from '@/lib/hooks/useClient'
import { StageAdvanceButton } from '@/components/StageAdvanceButton'

export default function ClientDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const { id } = params
  const { client, loading, error, refetch } = useClient(id)

  if (loading) {
    return (
      <div className="py-12">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error || !client) {
    return (
      <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
        {error || 'Client not found'}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={client.name} size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
            <p className="text-sm text-gray-500">{client.company}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            label={STATUS_LABELS[client.status]}
            colorClasses={STATUS_COLORS[client.status]}
          />
          <Badge
            label={PRIORITY_LABELS[client.priority]}
            colorClasses={PRIORITY_COLORS[client.priority]}
          />
        </div>
      </div>

      <Card header={<h2 className="text-lg font-semibold">Onboarding Progress</h2>}>
        <div className="space-y-4">
          <StageTracker
            currentStage={client.currentStage}
            completedStages={client.completedStages}
          />
          <div className="flex justify-end">
            <StageAdvanceButton
              clientId={client.id}
              currentStage={client.currentStage}
              onAdvance={refetch}
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card header={<h2 className="text-lg font-semibold">Contact Information</h2>}>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Email</dt>
              <dd className="text-sm text-gray-900">{client.email}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Assigned To</dt>
              <dd className="text-sm text-gray-900">{client.assignedTo}</dd>
            </div>
          </dl>
        </Card>

        <Card header={<h2 className="text-lg font-semibold">Timeline</h2>}>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Start Date</dt>
              <dd className="text-sm text-gray-900">{formatDate(client.startDate)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Target Date</dt>
              <dd className="text-sm text-gray-900">{formatDate(client.targetDate)}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Created</dt>
              <dd className="text-sm text-gray-900">{formatDate(client.createdAt)}</dd>
            </div>
          </dl>
        </Card>
      </div>

      {client.notes && (
        <Card header={<h2 className="text-lg font-semibold">Notes</h2>}>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{client.notes}</p>
        </Card>
      )}
    </div>
  )
}
