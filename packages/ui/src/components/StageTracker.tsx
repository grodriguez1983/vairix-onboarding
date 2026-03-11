import React from 'react'
import type { OnboardingStage } from '@vairix/types'
import { STAGE_ORDER, STAGE_LABELS } from '@vairix/constants'
import { isStageCompleted } from '@vairix/utils'

interface StageTrackerProps {
  currentStage: OnboardingStage
  completedStages: OnboardingStage[]
}

export function StageTracker({ currentStage, completedStages }: StageTrackerProps) {
  return (
    <div className="flex items-center gap-2">
      {STAGE_ORDER.map((stage, index) => {
        const completed = isStageCompleted(stage, completedStages)
        const isCurrent = stage === currentStage
        return (
          <React.Fragment key={stage}>
            {index > 0 && (
              <div
                className={`h-0.5 w-6 ${completed ? 'bg-green-500' : 'bg-gray-300'}`}
              />
            )}
            <div
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                completed
                  ? 'bg-green-100 text-green-700'
                  : isCurrent
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-gray-100 text-gray-500'
              }`}
            >
              {completed && (
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              {STAGE_LABELS[stage]}
            </div>
          </React.Fragment>
        )
      })}
    </div>
  )
}
