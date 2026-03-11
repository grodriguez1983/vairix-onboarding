import type { ClientSummary } from '@vairix/types'
import { STATUS_LABELS, STATUS_COLORS, PRIORITY_LABELS, PRIORITY_COLORS, STAGE_LABELS } from '@vairix/constants'
import { formatDate } from '@vairix/utils'
import { Card, Badge, Avatar, ProgressBar } from '@vairix/ui'
import { getStageProgress } from '@vairix/utils'
import { STAGE_ORDER } from '@vairix/constants'
import { isStageCompleted } from '@vairix/utils'

interface ClientCardProps {
  client: ClientSummary
}

export function ClientCard({ client }: ClientCardProps) {
  const completedStages = STAGE_ORDER.filter((stage) => {
    const stageIndex = STAGE_ORDER.indexOf(stage)
    const currentIndex = STAGE_ORDER.indexOf(client.currentStage)
    return stageIndex < currentIndex
  })

  const progress = getStageProgress(completedStages)

  return (
    <a href={`/clients/${client.id}`} className="block">
      <Card className="transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar name={client.name} />
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{client.name}</h3>
              <p className="text-sm text-gray-500">{client.company}</p>
            </div>
          </div>
          <div className="flex gap-2">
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
        <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
          <span>Stage: {STAGE_LABELS[client.currentStage]}</span>
          <span>Assigned to: {client.assignedTo}</span>
          <span>Target: {formatDate(client.targetDate)}</span>
        </div>
        <div className="mt-3">
          <ProgressBar value={progress} />
        </div>
      </Card>
    </a>
  )
}
