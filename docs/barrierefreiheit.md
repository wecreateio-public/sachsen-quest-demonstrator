# Barrierefreiheit

Ziel ist WCAG 2.1 Stufe AA (EN 301 549).
Stand: teilweise konform. Eine externe Prüfung gab es noch nicht; die Prüfung mit Screenreadern auf echten Geräten steht aus.

## Umgesetzte Maßnahmen

- `lang="de"`, genau eine `h1` pro Seite, Landmarks (Kopf, Navigation, Hauptinhalt, Fuß), Sprunglink "Zum Inhalt springen" als erstes Element.
- Beim Seitenwechsel springt der Fokus auf die Überschrift, der Seitentitel ändert sich, eine laufende Sprachausgabe stoppt.
- Alles ist per Tastatur bedienbar; sichtbarer Fokusrahmen; keine Zeitlimits, kein automatisches Weiterschalten, kein Ziehen, keine Mehrfinger-Gesten.
- Native Bedienelemente (`button`, `input`, `select`, `fieldset` und `legend`); ARIA nur für Statusmeldungen und Kartennamen.
- Ergebnisse der Minispiele erscheinen als Text in einer Statusmeldung (`role="status"`) und hängen nie nur an Farbe oder Ton.
- Memory-Karten unterscheiden sich durch Text und Rahmenart (gestrichelt, durchgezogen, doppelt), nicht nur durch Farbe.
- Zwei Kontrastmodi, Schriftgröße 100, 125 und 150 %, Einfache Sprache für alle Oberflächentexte, Vorlesen mit einer deutschen Stimme auf dem Gerät.
- Bewegungen sind bei `prefers-reduced-motion` und bei Tempo "ruhig" aus; erzwungene Farben (Windows-Kontrastmodus) werden unterstützt.
- Die Karte ist ein Bild mit Textalternative; die Orte sind zusätzlich als Liste bedienbar.

## Prüfungen

| Datum      | Prüfung                                                                                                                                                        | Werkzeug                                                            | Ergebnis                        |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------- |
| 2026-12-08 | axe-Regeln WCAG 2.0/2.1 A und AA auf allen 9 Seitenzuständen, je in Kontrast Standard, Kontrast hoch und bei 150 % Schrift                                     | Playwright 1.64.1, Chromium, axe-core 4.14.0 (`e2e/a11y.spec.ts`)   | bestanden, 0 Verstöße           |
| 2026-12-08 | axe-Regeln in jedem Zustand der Durchläufe (Start mit Fehler, Karte, Minispiele Anfang, Mitte, Ende, Bildbeitrag, Einstellungen, Info)                         | Playwright, axe-core (`e2e/*.spec.ts`)                              | bestanden, 0 Verstöße           |
| 2026-12-08 | axe-Regeln für Memory, Schätzfrage, Dilemma, Bildbeitrag und Rahmen als Komponenten                                                                            | Vitest Browser-Modus, Chromium, axe-core (`*.browser.spec.ts`)      | bestanden                       |
| 2026-12-08 | Umbruch ohne waagerechtes Scrollen bei 320, 640 und 1280 px Breite sowie im Querformat 844 x 390 px, jeweils bei 150 % Schrift                                 | Playwright                                                          | bestanden                       |
| 2026-12-08 | Zielgröße mindestens 44 x 44 px für Schaltflächen, Auswahlfelder, Eingabefelder und eigenständige Links (Kontrollkästchen und Optionsfelder samt Beschriftung) | Playwright                                                          | bestanden                       |
| 2026-12-08 | Fokus nie verdeckt: Tab durch jede Seite bei 320 px und 150 % Schrift                                                                                          | Playwright                                                          | bestanden                       |
| 2026-12-08 | Textabstände nach WCAG 1.4.12 (Zeilenhöhe 1,5, Absatzabstand 2, Zeichenabstand 0,12, Wortabstand 0,16): kein abgeschnittener Text, axe ohne Verstöße           | Playwright                                                          | bestanden                       |
| 2026-12-08 | Erzwungene Farben: Fokusrahmen sichtbar, Piktogramme in Systemtextfarbe, Kartenzustände mit Rahmenart und Text                                                 | Playwright, emulierter Modus in Chromium                            | bestanden                       |
| 2026-12-08 | Tastatur-Durchlauf von der Startseite über Memory bis zum Bild-Stück, nur mit Tab, Umschalt+Tab, Enter und Leertaste                                           | Playwright (`e2e/journey.spec.ts`)                                  | bestanden                       |
| 2026-12-08 | Offline nach dem ersten Besuch, keine Anfrage an fremde Server                                                                                                 | Playwright gegen den Produktions-Build (`e2e-prod/offline.spec.ts`) | bestanden                       |
| -          | Screenreader VoiceOver (iOS)                                                                                                                                   | manuell, Checkliste unten                                           | nicht ausgeführt                |
| -          | Screenreader NVDA (Windows)                                                                                                                                    | manuell, Checkliste unten                                           | nicht ausgeführt                |
| -          | Bedienung auf einem echten Smartphone, Zoom 200 % im Browser                                                                                                   | manuell                                                             | nicht ausgeführt                |
| -          | Firefox und Safari                                                                                                                                             | automatische Tests                                                  | nicht ausgeführt (nur Chromium) |

## Bekannte Einschränkungen

- Die Vorlesefunktion hängt von den Stimmen des Geräts ab und fehlt ohne lokale deutsche Stimme.
- Eine Prüfung mit Screenreadern auf echten Geräten steht noch aus.
- Die automatischen Prüfungen liefen nur in Chromium; erzwungene Farben wurden nur emuliert.
- axe findet nur einen Teil möglicher Barrieren; Verständlichkeit und Ansagen von Screenreadern prüft es nicht.

## Checkliste Screenreader

Für VoiceOver auf iPhone oder iPad (Safari) und NVDA unter Windows (Firefox oder Chrome).
Jeden Schritt mit "ja" oder "nein" und einer Notiz festhalten, danach die Tabelle oben und `statement` in `src/content/legal.ts` aktualisieren.

1. App öffnen: Seitentitel "Willkommen - Sachsen-Quest" wird angesagt, Sprache klingt deutsch.
2. Sprunglink "Zum Inhalt springen" ist das erste Element und springt in den Hauptinhalt.
3. Start: Feld "Gruppenname" ansteuern; der Hinweis "Bitte keine echten Namen verwenden." wird mit dem Feld angesagt.
4. Leer speichern: die Fehlermeldung wird ohne Fokuswechsel angesagt.
5. Namen speichern: Überschrift "Karte" wird angesagt und hat den Fokus.
6. Karte: das Kartenbild wird als ein Bild mit den drei Orten angesagt; die Markierungen sind nicht einzeln erreichbar.
7. Ortsliste: jeder Eintrag nennt Nummer, Name, Spieltyp und Status.
8. Memory: Karten werden als "Karte 3, verdeckt", nach dem Aufdecken als "Karte 3: Schwibbogen" angesagt.
9. Memory: "Paar gefunden" und "Kein Paar" werden angesagt, der Fokus bleibt auf der Karte; gefundene Karten sind als nicht verfügbar angesagt.
10. Schätzfrage: Feld und Schieberegler sind beschriftet; die Rückmeldung nach "Prüfen" wird angesagt.
11. Dilemma: nach "Weiter" wird die Überschrift des nächsten Schritts angesagt; die Auswahlgruppen nennen ihre Frage.
12. Nach dem Erledigen: der Bereich "Geschafft!" mit dem Bild-Stück ist erreichbar.
13. Bildbeitrag: Kontrollkästchen, Auswahlfelder und Regler sind beschriftet; die Vorschau wird mit ihrer Beschreibung angesagt.
14. Einstellungen: Einfache Sprache einschalten; Texte ändern sich; Kontrast hoch und 150 % Schrift bleiben bedienbar.
15. Info: Überschriften "Impressum", "Datenschutz" und "Erklärung zur Barrierefreiheit" sind über die Überschriften-Navigation erreichbar.
