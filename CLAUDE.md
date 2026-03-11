# Vairix Onboarding — Pattern Rules

Read this entire file before generating any code.

## Packages
- Shared types: `@vairix/types` — never redefine interfaces that exist here
- Shared constants: `@vairix/constants` — never hardcode values that exist here
- Shared utils: `@vairix/utils` — never reimplement functions that exist here
- UI components: `@vairix/ui` — never create new primitives outside this package

## Backend (NestJS)
- All data access goes through the repository — never query the in-memory store directly in a service
- DTOs are what the API receives — entities are the internal domain model — never mix them
- All errors are thrown as HttpException with a code from ERROR_CODES — never return error objects manually
- All responses are wrapped by response.interceptor.ts — never wrap manually in a controller
- Cache rules are defined in cache.service.ts — use @Cacheable decorator, never cache inline
- Pagination params are validated by pagination.pipe.ts — never validate manually in a controller

## Frontend (Next.js)
- All fetch calls go through lib/api.ts — never fetch directly in a component
- Filter state lives in hooks — never in page components
- Badge colors come from STATUS_COLORS or PRIORITY_COLORS in @vairix/constants — never hardcode Tailwind color classes for status or priority
- Avatar initials always use getInitials() from @vairix/utils
- Date display always uses formatDate() or formatDateShort() from @vairix/utils
- Stage progression logic always uses getNextStage() from @vairix/utils

## When asked to add a feature
1. Check @vairix/types for existing interfaces before creating new ones
2. Check @vairix/constants for existing values before hardcoding
3. Check @vairix/utils for existing functions before reimplementing
4. Check @vairix/ui for existing components before creating new ones
5. On the backend: repository → service → controller, never skip layers
6. On the frontend: api.ts → hook → component, never skip layers
