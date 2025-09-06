# CRM Modular Monorepo

Monorepo zawierające trzy główne aplikacje:
- **Web** – frontend w Next.js (App Router)
- **API** – backend w NestJS
- **Mobile** – aplikacja mobilna w Expo / React Native

## Struktura
```
apps/
  web/      # Next.js
  api/      # NestJS
  mobile/   # Expo / React Native
```

## Wymagania
- Node.js **20** (zalecane – spójne z CI)
- npm ≥ 9
- (Mobile) Expo Go / emulator

## Skrypty (root)
- Uruchom wszystkie naraz:
  ```bash
  npm run dev
  ```
- Sprawdź lint + testy we wszystkich workspace’ach:
  ```bash
  npm run check
  ```
- Wykonaj check, a potem start wszystkiego:
  ```bash
  npm run dev:checked
  ```
- Skróty per aplikacja:
  ```bash
  npm run dev:web
  npm run dev:api
  npm run dev:mobile
  ```
- Linty / testy zbiorczo:
  ```bash
  npm run lint
  npm run test
  ```

## Uruchamianie (dev)
### Web
```bash
npm run --workspace=apps/web dev
```
Dostęp: http://localhost:3000

### API
```bash
npm run --workspace=apps/api dev
```
Dostęp: http://localhost:3001  
CORS włączony dla `http://localhost:3000`.

### Mobile
```bash
npm run --workspace=apps/mobile dev
# równoważne:
npm run --workspace=apps/mobile start
```
Tunel (`--tunnel`) włączony; skanuj QR w Expo Go lub uruchom emulator.

## Lint
ESLint 9 (flat config) w **api**, **web** i **mobile**:
```bash
npm run --workspace=apps/api lint
npm run --workspace=apps/web lint
npm run --workspace=apps/mobile lint
```

## Testy
- **API**: Jest + Supertest (e2e `GET /`)
  ```bash
  npm run --workspace=apps/api test
  ```
- **Web**: Jest + `next/jest` + Testing Library
  ```bash
  npm run --workspace=apps/web test
  ```
- **Mobile**: Jest (preset `react-native`) + `babel-jest` + Testing Library RN  
  (skrypty testów wyłączają Winter Runtime Expo)
  ```bash
  npm run --workspace=apps/mobile test
  ```

## CI lokalne (GitHub Actions)
Workflow: `.github/workflows/local-ci.yml`
- Instaluje zależności
- Uruchamia `npm run check` (lint + testy we wszystkich aplikacjach)
- Buduje obraz Dockera dla API

## Docker (dev)
W root znajduje się `Dockerfile` do obrazu **API** używanego w CI/dev.

## Troubleshooting
- **Expo / sieć**: jeśli telefon nie łączy, używaj tunelu (domyślnie włączony) lub:
  ```bash
  npm exec --workspace=apps/mobile -- expo start --tunnel
  ```
- **Porty**: Web `3000`, API `3001` – upewnij się, że wolne.
- **Testy mobilne**: trzymaj zgodne wersje:
  - `babel-preset-expo` `^13`
  - `jest`/`babel-jest` `^29.7`
  - bez `jest-expo` (nieużywany)

## Roadmap (skrót)
- `packages/ui` (wspólne komponenty React)
- `packages/types` (wspólne typy TS)
- Integracja deployu (Cloud Build/Run), changesets/standard-version
