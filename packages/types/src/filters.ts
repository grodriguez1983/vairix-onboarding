import { ClientStatus, OnboardingStage, Priority } from './client'

export interface ClientFilters {
  status?: ClientStatus
  priority?: Priority
  stage?: OnboardingStage
  assignedTo?: string
  search?: string
}
