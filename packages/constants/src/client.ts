import type { ClientStatus, OnboardingStage, Priority } from '@vairix/types'

export const CLIENT_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  BLOCKED: 'blocked',
} as const

export const ONBOARDING_STAGES = {
  CONTRACT: 'contract',
  KICKOFF: 'kickoff',
  SETUP: 'setup',
  TRAINING: 'training',
  HANDOFF: 'handoff',
} as const

export const STAGE_ORDER: OnboardingStage[] = [
  'contract', 'kickoff', 'setup', 'training', 'handoff',
]

export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
} as const

export const STATUS_LABELS: Record<ClientStatus, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
  blocked: 'Blocked',
}

export const STAGE_LABELS: Record<OnboardingStage, string> = {
  contract: 'Contract',
  kickoff: 'Kickoff',
  setup: 'Setup',
  training: 'Training',
  handoff: 'Handoff',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
}

export const STATUS_COLORS: Record<ClientStatus, string> = {
  pending: 'bg-gray-100 text-gray-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  blocked: 'bg-red-100 text-red-700',
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
}
