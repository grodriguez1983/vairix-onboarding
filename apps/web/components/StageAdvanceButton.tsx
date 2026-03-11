'use client'

// TODO: Exercise task 1 — Implement StageAdvanceButton
//
// This component lets the user advance a client to the next onboarding stage.
//
// Requirements:
// - Receive the full Client object as a prop (type from @vairix/types)
// - Use getNextStage() from @vairix/utils to determine the next stage
// - Display the next stage name using STAGE_LABELS from @vairix/constants
// - Call advanceClientStage() from @/lib/api when clicked — never fetch directly
// - Show a loading state while the request is in progress
// - If the client is already at the final stage (getNextStage returns null),
//   do not render the button at all
// - After successful advancement, call the onAdvance callback prop
// - Do not create new types. Do not create new helpers. Do not hardcode stage names.
//
// Before implementing: read packages/utils/clients.ts, packages/constants/client.ts, apps/web/lib/api.ts

import type { Client } from '@vairix/types'

interface StageAdvanceButtonProps {
  client: Client
  onAdvance?: () => void
}

export function StageAdvanceButton({ client, onAdvance }: StageAdvanceButtonProps) {
  // TODO: Exercise task 1 — Replace this stub with the full implementation
  return (
    <button
      disabled
      className="rounded-md bg-gray-300 px-4 py-2 text-sm font-medium text-gray-500 cursor-not-allowed"
    >
      Advance Stage (not implemented)
    </button>
  )
}
