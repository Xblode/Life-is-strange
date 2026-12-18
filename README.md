# Life is Strange

Personal local-first workspace. Phase 1 — static shell foundation.

## Run
`pnpm install` then `pnpm dev`.

## Stack
React 19, TypeScript, Vite, pnpm workspace. Tauri 2 and Rust Core are reserved for the next integration step.

## Boundaries
`src/shell` owns navigation and layout. `packages/*` hold shared contracts and UI. `modules/*` are independent business domains. `apps/desktop` is the native host and `apps/core-server` is reserved for the Rust Core. No real personal or financial data should be committed.
