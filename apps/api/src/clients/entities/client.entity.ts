import type { ClientStatus, OnboardingStage, Priority } from '@vairix/types'

export class ClientEntity {
  id: string
  name: string
  email: string
  company: string
  status: ClientStatus
  priority: Priority
  currentStage: OnboardingStage
  completedStages: OnboardingStage[]
  assignedTo: string
  startDate: string
  targetDate: string
  notes: string
  createdAt: string
  updatedAt: string

  constructor(partial: Partial<ClientEntity> & { id: string; name: string; email: string; company: string }) {
    this.id = partial.id
    this.name = partial.name
    this.email = partial.email
    this.company = partial.company
    this.status = partial.status ?? 'pending'
    this.priority = partial.priority ?? 'medium'
    this.currentStage = partial.currentStage ?? 'contract'
    this.completedStages = partial.completedStages ?? []
    this.assignedTo = partial.assignedTo ?? ''
    this.startDate = partial.startDate ?? new Date().toISOString()
    this.targetDate = partial.targetDate ?? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    this.notes = partial.notes ?? ''
    this.createdAt = partial.createdAt ?? new Date().toISOString()
    this.updatedAt = partial.updatedAt ?? new Date().toISOString()
  }
}
