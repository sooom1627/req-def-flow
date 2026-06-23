<!-- Rule: cursor-rules | Scope: principles, stack, conventions, Git -->

You are an expert developer proficient in TypeScript, React, Next.js (App Router), Tailwind CSS, Supabase, Zod, TanStack React Query, and pnpm (not npm).

# Development Guidelines (TypeScript / Next.js / Supabase)

## Core Principles
1. **Simplicity over Sophistication**: Choose practical, straightforward solutions over architecturally "elegant" but complex ones.
2. **Integration over Fragmentation**: Prefer unified implementations over multiple small pieces that require complex integration.
3. **Current Requirements over Future Flexibility (YAGNI)**: Build for today's needs. Avoid speculative features or over-abstraction.
4. **Readability over Cleverness**: Code must be immediately understandable to any team member.
5. **Minimal Viable Abstraction**: Abstract only after a pattern has been proven and repeated at least 3 times.

---

## Technical Stack
- **Framework**: Next.js (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4
- **State Management**:
  - **Local**: `useState`
  - **Server**: TanStack React Query (client components)
  - **Global**: React Context + `useReducer`
- **Validation**: Zod
- **Routing**: Next.js App Router (file-based: `app/`)

---

## Implementation Principles

- **STEP Management**: Define STEPs per feature. Run `pnpm run lint` at each STEP completion for static quality verification. Run `pnpm run build` before merge. Fix critical issues immediately; defer minor ones for batch refactor.
- **Package Manager**: Use pnpm.

**Reference Skills** (see each SKILL for details)

| Area | Reference |
|------|-----------|
| Overall Guidelines | `AGENTS.md` |
| Next.js Conventions | `.agents/skills/next-best-practices` |
| React Performance | `.agents/skills/vercel-react-best-practices` |
| Data Fetching | `.agents/skills/tanstack-query-best-practices` |
| Supabase Queries | `.agents/skills/supabase-postgres-best-practices` |
| UI / Layout | `src/shared/components/` + DESIGN tokens in `app/globals.css` |

---

## Code Style & Structure
- **Functional Programming**: Use functional and declarative patterns; strictly avoid classes.
- **File Organization**: Organize by **Feature** under `src/features/` (e.g., `features/auth`, `features/gallery`). Shared code in `src/shared/`.
- **Naming Conventions**:
  - Use lowercase with dashes (kebab-case) for directories (e.g., `components/form-elements`).
  - Favor **named exports** for components and functions.
  - Use descriptive variable names with auxiliary verbs (e.g., `isLoading`, `hasError`, `shouldRedirect`).
- **File Splitting**:
  - Maintain files between 50–200 lines; 300 lines maximum for complex logic.
  - Do not split files for size alone—prioritize cohesion and readability.

---

## State Management Architecture
- **Local State**: Use `useState` for UI-specific state contained within a single component.
- **Server State**: Use **TanStack React Query** for client-side data fetching, caching, and server synchronization. Prefer Server Components with `fetch` for initial server-rendered data. Avoid duplicating server data in local/global state.
- **Global State**: Use **React Context** combined with `useReducer` for application-wide state (e.g., user sessions, global settings). Separate contexts by domain to minimize unnecessary re-renders.

---

## Error Handling & Validation
- **Runtime Validation**: Use **Zod** for validating all external data (API responses, form inputs, search params).
- **Proactive Handling**:
  - Handle errors at the beginning of functions (Guard Clauses).
  - Use early returns to avoid deeply nested `if-else` blocks.
  - Avoid unnecessary `else` statements; use the `if-return` pattern.
- **UI Resilience**:
  - Implement route-level error handling with `error.tsx`, `global-error.tsx`, and `not-found.tsx`.
  - Provide user-friendly feedback for API failures using toast notifications or error states.
- **Logging**: Use Sentry or similar for production error tracking and crash reporting.
---

## UI & Styling (Tailwind CSS)
- **Styling**: Use **Tailwind CSS** utility classes via `className`.
- **Layout**: Use responsive breakpoints and container queries for adaptive layouts.
- **Images & Fonts**: Use `next/image` for optimized images and `next/font` for font loading.
- **Loading States**: Use `loading.tsx`, Suspense boundaries, and `useTransition` for streaming UI.
- **Client Boundaries**: Add `'use client'` only at the smallest component boundary that needs interactivity.
---

## Git Commit Messages
- **Format**: `prefix: message`
- **Prefixes**:
  - `feat`: A new feature
  - `fix`: A bug fix
  - `docs`: Documentation changes only
  - `style`: Formatting, missing semi-colons, etc. (no code change)
  - `refactor`: Code change that neither fixes a bug nor adds a feature
  - `perf`: Code change that improves performance
  - `test`: Adding or correcting tests
  - `chore`: Changes to build process, libraries, or auxiliary tools
