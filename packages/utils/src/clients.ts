import type { ClientStatus, OnboardingStage } from '@vairix/types'
import { STAGE_ORDER } from '@vairix/constants'

export function getNextStage(current: OnboardingStage): OnboardingStage | null {
  const currentIndex = STAGE_ORDER.indexOf(current)
  if (currentIndex === -1 || currentIndex === STAGE_ORDER.length - 1) {
    return null
  }
  return STAGE_ORDER[currentIndex + 1]
}

export function isStageCompleted(
  stage: OnboardingStage,
  completed: OnboardingStage[],
): boolean {
  return completed.includes(stage)
}

export function getStageProgress(completed: OnboardingStage[]): number {
  return Math.round((completed.length / STAGE_ORDER.length) * 100)
}

export function isOverdue(targetDate: string, status: ClientStatus): boolean {
  if (status === 'completed') return false
  return new Date(targetDate) < new Date()
}
