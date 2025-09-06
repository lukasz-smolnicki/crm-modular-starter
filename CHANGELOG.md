# Changelog – CRM Modular

## [0.1.1] - 2025-08-15
### Added
- Root scripts to run all workspaces at once: `lint`, `test`, `check`.
### Changed
- Local CI workflow now uses a single `npm run check` to run lint + tests across all apps.

## [0.1.0] - 2025-08-15
### Added
- Wspólny `tsconfig.base.json` i dziedziczenie w aplikacjach.
- Skróty uruchamiania `dev:web`, `dev:api`, `dev:mobile` w root `package.json`.
- CORS w API dla `http://localhost:3000`.
- Obsługa zmiennej PORT w API (Cloud Run).
- Dockerfile w root dla API.
- Lokalny pipeline CI z testami i buildem obrazu API.
