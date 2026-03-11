export type ClientStatus = 'pending' | 'in_progress' | 'completed' | 'blocked'
export type OnboardingStage = 'contract' | 'kickoff' | 'setup' | 'training' | 'handoff'
export type Priority = 'low' | 'medium' | 'high' | 'critical'

export interface Client {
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
}

export interface ClientSummary {
  id: string
  name: string
  company: string
  status: ClientStatus
  priority: Priority
  currentStage: OnboardingStage
  assignedTo: string
  targetDate: string
}
