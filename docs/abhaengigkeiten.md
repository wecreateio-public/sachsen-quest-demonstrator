# Abhängigkeiten

Die App kommt bewusst mit wenigen Paketen aus: Laufzeit nur Angular und rxjs, keine UI-Bibliothek, kein CSS-Framework, keine Zustands-, Übersetzungs- oder Icon-Bibliothek.
Versionen laut `pnpm-lock.yaml`.

## Laufzeit (im ausgelieferten Code)

| Komponente                                        | Version | Lizenz     | Zweck                                          | Alternative                           | Austauschaufwand                     |
| ------------------------------------------------- | ------- | ---------- | ---------------------------------------------- | ------------------------------------- | ------------------------------------ |
| @angular/core, common, compiler, platform-browser | 22.2.3  | MIT        | Komponenten, Signale, Vorlagen                 | anderes Framework (z. B. Lit, Svelte) | hoch: alle Komponenten neu schreiben |
| @angular/service-worker                           | 22.2.3  | MIT        | Offline-Fähigkeit, Vorab-Caching aller Dateien | Workbox oder eigener Service Worker   | mittel: Caching-Regeln neu umsetzen  |
| rxjs                                              | 7.8.2   | Apache-2.0 | von Angular benötigt                           | keine (Angular-Voraussetzung)         | entfällt                             |

## Entwicklung und Tests

| Komponente                                              | Version | Lizenz     | Zweck                                  | Alternative                 | Austauschaufwand                   |
| ------------------------------------------------------- | ------- | ---------- | -------------------------------------- | --------------------------- | ---------------------------------- |
| @angular/build, @angular/cli, @angular/compiler-cli     | 22.2.3  | MIT        | Build und Entwicklungsserver           | Vite mit Angular-Plugin     | mittel                             |
| typescript                                              | 6.0.3   | Apache-2.0 | Typprüfung                             | keine sinnvolle             | entfällt                           |
| vitest, @vitest/browser-playwright, @vitest/coverage-v8 | 5.0.5   | MIT        | Unit- und Komponententests, Abdeckung  | Jest, Web Test Runner       | mittel: Testaufbau anpassen        |
| jsdom                                                   | 30.1.3  | MIT        | DOM für Unit-Tests                     | happy-dom                   | gering                             |
| @playwright/test                                        | 1.64.1  | Apache-2.0 | End-to-End-Tests, App-Icons erzeugen   | Cypress                     | hoch: alle E2E-Tests neu schreiben |
| axe-core, @axe-core/playwright                          | 4.14.0  | MPL-2.0    | automatische Barrierefreiheits-Prüfung | Pa11y (nutzt ebenfalls axe) | gering                             |
| oxlint                                                  | 1.89.0  | MIT        | Linter                                 | ESLint                      | gering                             |
| oxfmt                                                   | 0.74.0  | MIT        | Formatierung                           | Prettier                    | gering                             |
