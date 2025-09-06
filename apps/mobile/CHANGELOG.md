# Changelog

## [0.0.3] - 2025-08-15
### Changed
- Zgodność z Expo 53: `babel-preset-expo` → ^13.0.0, `jest`/`babel-jest` → ^29.7.0, `@types/jest` → ^29.5.12.
- Usunięto `jest-expo`; testy oparte na presiecie `react-native` w `jest.config.mjs`.
- Testy uruchamiane z `EXPO_NO_WINTER_RUNTIME=1` (bez wpływu na runtime aplikacji).

## [0.0.2] - 2025-08-15
### Added
- ESLint (flat) i skrypty: `lint`, `lint:fix`, `check`.
- Konfiguracja testów: preset `react-native`, `babel-jest`, `@testing-library/react-native`, `@testing-library/jest-native`.
- Test dymny `test/app.test.tsx` sprawdzający tekst na ekranie.

### Changed
- `package.json` — dodano `dev` i ustawiono testy przez `cross-env EXPO_NO_WINTER_RUNTIME=1`.
- `babel.config.js` z presetem `babel-preset-expo` dla transformacji w testach.

## [0.0.1] - 2025-08-15
### Added
- Początkowe ustawienie aplikacji mobilnej (Expo SDK 53): `index.js` z `registerRootComponent(App)`, `App.tsx` z prostym ekranem, `app.json`.
- Skrypt uruchomieniowy: `start` (`expo start --tunnel`).
