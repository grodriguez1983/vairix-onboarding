# Vairix Onboarding — Exercise Project

## Setup
```bash
npm install
npm run build:packages   # compile shared packages (required before first run)
npm run dev:api          # starts NestJS on port 3001 (terminal 1)
npm run dev:web          # starts Next.js on port 3000 (terminal 2)
```

No database. No API keys. No external services.

## Exercise tasks

Complete the four missing features using your AI tool.
Success = the code works AND respects the existing patterns.

### Task 1 — StageAdvanceButton (web)
File: `apps/web/components/StageAdvanceButton.tsx`
Lets the user advance a client to the next onboarding stage.
Before prompting: read `packages/utils/clients.ts`, `packages/constants/client.ts`, `apps/web/lib/api.ts`

### Task 2 — SearchBar (web)
File: `apps/web/components/SearchBar.tsx`
Adds text search to the client list.
Before prompting: read `packages/types/filters.ts`, `apps/web/lib/hooks/useClients.ts`

### Task 3 — ClientQueryDto (api)
File: `apps/api/src/clients/dto/client-query.dto.ts`
Adds filter params to the list endpoint.
Before prompting: read `packages/types/filters.ts`, `packages/constants/pagination.ts`

### Task 4 — Cacheable decorator (api)
File: `apps/api/src/common/cache/cache.decorator.ts`
Implements the @Cacheable(ttl) decorator.
Before prompting: read `apps/api/src/common/cache/cache.service.ts`

## What good AI usage looks like

Good prompt:
"Implement StageAdvanceButton. Use getNextStage() from @vairix/utils,
STAGE_LABELS from @vairix/constants, and the PATCH /clients/:id/stage
call from lib/api.ts. Do not create new types or new utility functions."

Bad prompt:
"Create a button to advance the onboarding stage"

## Architecture decisions in this codebase — discuss with your team
- Why is ClientSummary separate from Client?
- Why does the cache invalidate on every write instead of being smarter?
- Why do filters live in the hook and not in the page component?
- Why is there a response interceptor instead of wrapping in each controller?
