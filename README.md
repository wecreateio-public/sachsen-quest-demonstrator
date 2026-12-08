# Sachsen-Quest

Spielbarer Demonstrator einer mobilen Lern-App mit Spielelementen für Schulklassen, entwickelt von der WeCreate GmbH.
Die App zeigt, wie Barrierefreiheit, Datenschutz durch Technikgestaltung, Offline-Fähigkeit und offener Quellcode in einer Bildungs-App zusammenkommen.
Orte, Aufgaben und Texte sind Platzhalter.

![Karte mit drei Orten](docs/screenshots/karte.png)

## Was die App kann

- Startseite mit pseudonymem Gruppennamen (Vorschläge oder eigener Name, Hinweis "keine echten Namen").
- Karte von Sachsen mit drei Orten, jeweils mit einem Minispiel: Memory, Schätzfrage, Dilemma.
- Für jeden erledigten Ort ein Bild-Stück; aus allen drei entsteht ein Bildbeitrag (PNG plus Metadaten als JSON, ohne Gruppennamen).
- Einstellungen: Vorlesen (nur mit einer deutschen Stimme auf dem Gerät), Tempo, Kontrast, Schriftgröße, Einfache Sprache, alles löschen.
- Info-Seite mit Impressum, Datenschutzhinweis, Erklärung zur Barrierefreiheit und Lizenzen.
- Keine Punkte, keine Ranglisten, keine Zeitlimits, keine Zufallsbelohnungen: Belohnt wird nur das Erledigen.

## Datenschutz

- Kein Server, kein Konto, keine Cookies, keine Analyse.
- Der Spielstand liegt nur im `localStorage` des Browsers unter dem Schlüssel `sqd:v1`.
- Die App lädt nichts von fremden Servern (keine CDNs, Web-Fonts, Kartenkacheln); ein Test prüft das.

## Starten

Voraussetzungen: Node.js 26 oder neuer und pnpm (Version aus `package.json`, Feld `packageManager`).

```bash
pnpm install
pnpm start
```

Die App läuft dann unter http://localhost:4400.

## Bauen

```bash
pnpm build
```

Vor jedem Build prüft `prebuild` alle Inhalte (siehe [Inhaltsformat](docs/inhaltsformat.md)); unvollständige Inhalte brechen den Build ab.
Das Ergebnis liegt in `dist/web/browser` und ist eine statische Website mit Service Worker.

## Testen

| Befehl                 | Prüft                                                                                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm test`            | Logik (Spielstand, Memory, Schätzfrage, Bildbeitrag, Inhalte, Vorlesen)                                                                                            |
| `pnpm test:components` | Komponenten im echten Browser, inklusive axe                                                                                                                       |
| `pnpm e2e:smoke`       | Durchlauf per Tastatur, alle Seiten mit axe in beiden Kontrasten und bei 150 % Schrift, Umbruch bei 320 px, Querformat, Textabstände, erzwungene Farben, Downloads |
| `pnpm e2e:prod`        | Produktions-Build: offline spielbar nach dem ersten Besuch, keine Anfrage an fremde Server                                                                         |

Die Playwright-Tests brauchen Chromium: `pnpm exec playwright install chromium`.
Die Ergebnisse stehen in [Barrierefreiheit](docs/barrierefreiheit.md).

## Veröffentlichen

Service Worker und `crypto.randomUUID` funktionieren nur über HTTPS (oder `localhost`).
Die App nutzt relative Pfade und läuft deshalb auch in einem Unterverzeichnis.

- Statisch: Inhalt von `dist/web/browser` auf einen Webserver mit HTTPS kopieren.
  `index.html`, `ngsw.json`, `ngsw-worker.js`, `safety-worker.js` und `manifest.webmanifest` brauchen `Cache-Control: no-cache`, Dateien mit Hash im Namen dürfen dauerhaft gecacht werden.
- Container: `docker build -t sachsen-quest .` und `docker run -p 8080:8080 sachsen-quest`.
  Das Image nutzt nginx mit den Cache-Regeln aus `default.conf.template` und schreibt kein Zugriffsprotokoll.

Eine neue Version erreicht installierte Apps beim übernächsten Öffnen: beim ersten Öffnen lädt der Service Worker sie, beim nächsten Öffnen ist sie aktiv.

## Aufbau

```
src/app.ts             Rahmen: Kopfzeile, Fußzeile, Sprunglink, Seitenwahl über die URL (#/karte)
src/nav.ts             Navigation über den URL-Hash, Fokus auf die Überschrift, Seitentitel
src/state.ts           Spielstand, Speichern unter sqd:v1, Regeln für Fortschritt und Bild-Stücke
src/speech.ts          Vorlesen mit einer deutschen Stimme auf dem Gerät
src/content/           alle Texte (Standard und Einfache Sprache), Orte, Piktogramme, Karte, Rechtstexte, Prüfung
src/screens/           Start, Karte, Ort, Bildbeitrag, Einstellungen, Info
src/minigames/         Memory, Schätzfrage, Dilemma; Spiellogik in memory.ts und estimate.ts
src/ui/                Vorlesen-Knopf, Piktogramme
src/styles.css         Farben, Kontrastmodus, Schriftgröße, Fokusrahmen, erzwungene Farben
e2e/, e2e-prod/        Playwright-Tests (Entwicklungs- und Produktions-Build)
scripts/               Karten-Umriss, App-Icons, statischer Server für Tests
```

## Inhalte bearbeiten

Alle Texte stehen in `src/content/content.ts`, jeweils in Standardsprache (`text`) und Einfacher Sprache (`simple`, höchstens 12 Wörter pro Satz).
Wie Orte, Minispiele und Piktogramme aufgebaut sind, beschreibt [Inhaltsformat](docs/inhaltsformat.md).

## Karte

Der Umriss von Sachsen stammt aus Natural Earth 1:10m admin-1 (gemeinfrei) und wurde mit `node scripts/outline.mjs` auf 150 Punkte vereinfacht.
Die App-Icons erzeugt `node scripts/icons.mjs` aus diesem Umriss.

## Lizenzen

- Quellcode: [EUPL-1.2](LICENSE).
- Texte, Piktogramme und Dokumentation: [CC BY-SA 4.0](LICENSE-content.md).
- Abhängigkeiten und ihre Lizenzen: [Abhängigkeiten](docs/abhaengigkeiten.md).

## Vor Veröffentlichung

- [x] In `src/content/legal.ts` `CONTACT_EMAIL` und `HOSTING_NOTE` (Server-Protokolle des Hosters) eintragen; `REPO_URL` prüfen.
- [ ] Impressum und Datenschutzhinweis auf der Info-Seite lesen und freigeben.
- [ ] Mit Screenreader prüfen (VoiceOver auf iPad oder iPhone, NVDA unter Windows) nach der Checkliste in [Barrierefreiheit](docs/barrierefreiheit.md), außerdem auf einem echten Smartphone.
- [ ] Danach Ergebnisse und Datum in `docs/barrierefreiheit.md` sowie Stand, bekannte Einschränkungen und Datum in `statement` in `src/content/legal.ts` aktualisieren.
- [ ] Über HTTPS veröffentlichen und einmal online öffnen; auf der Info-Seite muss "Offline bereit" stehen.
