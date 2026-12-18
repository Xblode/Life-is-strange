# Desktop host

Tauri 2 host for the shared frontend.

## Current Phase 1 scope

- Rust/Tauri application entry point.
- Main-window configuration.
- Vite development and production-asset paths.
- Development command exposed at the repository root as pnpm desktop.

The host is an initial wrapper, not yet a distributable Windows application. Tray integration, close-to-tray behavior, background Core lifecycle, OS file operations, installer bundling and application signing are not implemented. Do not describe those features as available.
