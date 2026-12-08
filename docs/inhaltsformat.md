# Inhaltsformat

Alle Inhalte sind typisierte Daten in `src/content/`.
Die Typen stehen in `src/content/types.ts`, die Prüfung in `src/content/validate.ts`.

## Dateien

| Datei           | Inhalt                                                                                                                        |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `content.ts`    | App-Name (`APP_NAME`), alle Oberflächentexte (`ui`), Bild-Stücke (`items`), Orte mit Minispielen (`places`), Namensvorschläge |
| `pictograms.ts` | selbst gezeichnete Piktogramme als SVG-Pfade                                                                                  |
| `legal.ts`      | Impressum, Datenschutzhinweis, Erklärung zur Barrierefreiheit, `REPO_URL`, `CONTACT_EMAIL`, `HOSTING_NOTE`                    |
| `outline.ts`    | Umriss von Sachsen, erzeugt mit `node scripts/outline.mjs`                                                                    |

## Texte

Jeder Oberflächentext ist ein Objekt mit zwei Fassungen:

```ts
{ text: 'Bitte keine echten Namen verwenden.', simple: 'Nehmt bitte keine echten Namen.' }
```

- `text`: Standardsprache.
- `simple`: Einfache Sprache: kurze Hauptsätze, höchstens 12 Wörter pro Satz, keine Redewendungen, Anrede "ihr".
- Platzhalter in geschweiften Klammern (`{n}`, `{name}`) werden beim Anzeigen ersetzt.
- Ausgenommen sind Eigennamen (App, Orte, Bild-Stücke) und die Rechtstexte in `legal.ts` (Impressum, Datenschutz): sie sind einfache Zeichenketten.

## Orte

| Feld         | Pflicht | Bedeutung                                          |
| ------------ | ------- | -------------------------------------------------- |
| `id`         | ja      | ASCII-Kennung, Teil der Adresse `#/ort/<id>`       |
| `name`       | ja      | Anzeigename mit Umlauten                           |
| `lon`, `lat` | ja      | Koordinaten für die Markierung auf der Karte       |
| `intro`      | ja      | Einführung (Text mit beiden Fassungen)             |
| `item`       | ja      | Kennung des Bild-Stücks aus `items`                |
| `minigame`   | ja      | Minispiel, Typ `memory`, `estimate` oder `dilemma` |

Minispiele:

- `memory`: `title`, `instructions`, `cards` (12 Piktogramm-Kennungen, jede genau zweimal, in fester Reihenfolge).
- `estimate`: `title`, `hint`, `answer`, `min`, `max`; Rückmeldung "Sehr nah dran" bis 10 % Abweichung, "Nah dran" bis 30 %.
- `dilemma`: `title`, `situation`, `options` (je `title`, `pro`, `contra`, `consequence`).

## Piktogramme

Jedes Piktogramm hat eine Textalternative `alt` (beide Fassungen), Pfade in Textfarbe (`paths`) und Pfade in Akzentfarbe (`accent`), alle im `viewBox` 0 0 64 64.

## Prüfung

`validate.ts` lehnt Inhalte ab, wenn

- ein Text keine Einfache-Sprache-Fassung hat oder ein Satz darin mehr als 12 Wörter hat,
- ein Piktogramm keine Textalternative hat,
- ein Ort ein unbekanntes Bild-Stück oder einen unbekannten Minispiel-Typ nennt,
- ein Bild-Stück ein unbekanntes Piktogramm nennt.

Die Fehlermeldung nennt die Stelle, zum Beispiel `ui.start.hint: missing simple variant`.
Die Prüfung läuft in `pnpm test` und vor jedem `pnpm build`.

## Neuen Ort hinzufügen

1. Piktogramm für das Bild-Stück in `pictograms.ts` ergänzen und die Kennung in `types.ts` (`PictogramId`) eintragen.
2. Bild-Stück in `items` und die Kennungen in `types.ts` (`ItemId`, `PlaceId`) ergänzen.
3. Ort in `places` mit Einführung und Minispiel eintragen.
4. Den Text `ui.map.image` (Textalternative der Karte) und die Zählung "von 3 Orten" anpassen.
5. `pnpm test` ausführen: die Prüfung zeigt fehlende Angaben.

## Neues Minispiel hinzufügen

1. Typ in `types.ts` (`MinigameType`, `Minigame`) und in `validate.ts` (`MINIGAMES`) ergänzen.
2. Spiellogik als reine Funktionen mit Unit-Tests anlegen, Komponente in `src/minigames/`.
3. Komponente in `src/screens/place.ts` einbinden; Ergebnisse als Text in einer Statusmeldung (`role="status"`) ausgeben.
