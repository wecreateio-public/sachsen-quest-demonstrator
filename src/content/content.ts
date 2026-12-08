import type { Item, PictogramId, Place, Text } from './types';

export const APP_NAME = 'Sachsen-Quest';

const v = (text: string, simple: string): Text => ({ text, simple });

/** Replaces `{key}` placeholders in a shown text variant. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));
}

export const groupSuggestions: Record<'tiere' | 'farben' | 'dinge', string[]> = {
  tiere: ['Die Füchse', 'Die Eulen', 'Die Biber', 'Die Luchse', 'Die Dachse', 'Die Igel'],
  farben: ['Team Blau', 'Team Grün', 'Team Orange', 'Team Lila', 'Team Gelb', 'Team Türkis'],
  dinge: [
    'Die Kompasse',
    'Die Laternen',
    'Die Rucksäcke',
    'Die Fernrohre',
    'Die Landkarten',
    'Die Taschenlampen',
  ],
};

export const ui = {
  shell: {
    skip: v('Zum Inhalt springen', 'Zum Inhalt'),
    nav: v('Hauptmenü', 'Menü'),
    map: v('Karte', 'Karte'),
    settings: v('Einstellungen', 'Einstellungen'),
    info: v('Info', 'Info'),
    group: v('Gruppe: {name}', 'Gruppe: {name}'),
    footer: v(
      'Demonstrator der WeCreate GmbH. Kein Angebot der Landesausstellung. Inhalte sind Platzhalter.',
      'Das ist eine Probe-App der WeCreate GmbH. Sie ist kein Angebot der Landesausstellung. Die Inhalte sind nur Beispiele.'
    ),
    readAloud: v('Vorlesen', 'Vorlesen'),
  },
  start: {
    title: v('Willkommen', 'Willkommen'),
    intro: v(
      'Dieses Lernspiel führt eure Klasse zu drei Orten in Sachsen. An jedem Ort löst ihr gemeinsam eine kleine Aufgabe. Für jede erledigte Aufgabe bekommt ihr ein Bild-Stück für euren Bildbeitrag.',
      'Dieses Spiel führt eure Klasse zu drei Orten in Sachsen. An jedem Ort löst ihr eine Aufgabe. Dafür bekommt ihr jedes Mal ein Bild-Stück.'
    ),
    groupHeading: v('Wie heißt eure Gruppe?', 'Wie heißt eure Gruppe?'),
    suggestions: v('Lasst euch einen Namen vorschlagen:', 'Nehmt einen Vorschlag:'),
    suggestionTiere: v('Tiere', 'Tiere'),
    suggestionFarben: v('Farben', 'Farben'),
    suggestionDinge: v('Dinge', 'Dinge'),
    own: v('Oder wählt einen eigenen Gruppennamen:', 'Oder schreibt einen eigenen Namen:'),
    field: v('Gruppenname', 'Name der Gruppe'),
    hint: v('Bitte keine echten Namen verwenden.', 'Nehmt bitte keine echten Namen.'),
    save: v('Speichern und los', 'Speichern und los'),
    error: v('Der Gruppenname muss 1 bis 30 Zeichen lang sein.', 'Der Name braucht 1 bis 30 Zeichen.'),
  },
  map: {
    title: v('Karte', 'Karte'),
    intro: v(
      'Wählt einen Ort aus der Liste. Ihr könnt die Orte in jeder Reihenfolge besuchen.',
      'Wählt einen Ort aus der Liste. Die Reihenfolge ist egal.'
    ),
    image: v(
      'Umriss von Sachsen mit drei Orten: 1 Fichtelberg im Süden, 2 Göltzschtalbrücke im Südwesten, 3 Meißen im Norden.',
      'Karte von Sachsen mit drei Orten. 1 Fichtelberg im Süden. 2 Göltzschtalbrücke im Südwesten. 3 Meißen im Norden.'
    ),
    places: v('Orte', 'Orte'),
    progress: v('{n} von 3 Orten erledigt', '{n} von 3 Orten erledigt'),
    collage: v('Zum Bildbeitrag', 'Zum Bildbeitrag'),
    memory: v('Memory', 'Memory: Paare finden'),
    estimate: v('Schätzfrage', 'Schätzen'),
    dilemma: v('Dilemma', 'Entscheiden'),
    offen: v('offen', 'offen'),
    begonnen: v('begonnen', 'angefangen'),
    erledigt: v('erledigt', 'erledigt'),
  },
  place: {
    back: v('Zurück zur Karte', 'Zurück zur Karte'),
    doneHeading: v('Geschafft!', 'Geschafft!'),
    doneText: v(
      'Ihr habt diesen Ort erledigt. Dafür bekommt ihr dieses Bild-Stück für euren Bildbeitrag:',
      'Ihr habt diesen Ort geschafft. Ihr bekommt dieses Bild-Stück:'
    ),
  },
  memory: {
    cardHidden: v('Karte {n}, verdeckt', 'Karte {n}, verdeckt'),
    cardOpen: v('Karte {n}: {name}', 'Karte {n}: {name}'),
    cardFound: v('Karte {n}: {name}, gefunden', 'Karte {n}: {name}, gefunden'),
    hiddenFace: v('Karte {n}', 'Karte {n}'),
    found: v('gefunden', 'gefunden'),
    keys: v(
      'Mit der Tastatur wechselt ihr mit den Pfeiltasten zwischen den Karten.',
      'Mit den Pfeil-Tasten geht ihr von Karte zu Karte.'
    ),
    pair: v('Paar gefunden.', 'Paar gefunden.'),
    noPair: v(
      'Kein Paar. Die nächste Karte, die ihr wählt, deckt beide wieder zu.',
      'Kein Paar. Wählt die nächste Karte.'
    ),
    first: v('Erste Karte: {name}. Wählt eine zweite Karte.', 'Erste Karte: {name}. Wählt noch eine Karte.'),
    done: v('Alle sechs Paare gefunden!', 'Ihr habt alle sechs Paare gefunden!'),
  },
  estimate: {
    field: v('Eure Schätzung in Millionen', 'Eure Zahl in Millionen'),
    range: v('Schätzung mit dem Schieberegler', 'Zahl mit dem Regler'),
    unit: v('Millionen', 'Millionen'),
    check: v('Prüfen', 'Prüfen'),
    showHint: v('Tipp zeigen', 'Tipp zeigen'),
    resolve: v('Auflösen', 'Auflösen'),
    error: v('Bitte gebt eine ganze Zahl von 1 bis 50 ein.', 'Gebt eine ganze Zahl von 1 bis 50 ein.'),
    veryClose: v('{value} Millionen: Sehr nah dran!', '{value} Millionen: Sehr nah dran!'),
    close: v(
      '{value} Millionen: Nah dran. Versucht es noch einmal.',
      '{value} Millionen: Nah dran. Versucht es noch mal.'
    ),
    tooHigh: v('{value} Millionen: Das ist zu hoch.', '{value} Millionen: Das ist zu hoch.'),
    tooLow: v('{value} Millionen: Das ist zu niedrig.', '{value} Millionen: Das ist zu niedrig.'),
    answer: v(
      'Die Göltzschtalbrücke besteht aus etwa 26 Millionen Ziegeln.',
      'Die Brücke hat etwa 26 Millionen Ziegel.'
    ),
  },
  dilemma: {
    example: v('Beispiel: Diese Situation ist ausgedacht.', 'Beispiel: Diese Geschichte ist ausgedacht.'),
    step: v('Schritt {n} von {total}', 'Schritt {n} von {total}'),
    situation: v('Die Situation', 'Das ist los'),
    option: v('Möglichkeit {n}: {title}', 'Idee {n}: {title}'),
    pro: v('Das spricht dafür', 'Das ist gut daran'),
    contra: v('Das spricht dagegen', 'Das ist schlecht daran'),
    next: v('Weiter', 'Weiter'),
    choose: v('Welche Möglichkeit wählt ihr?', 'Welche Idee wählt ihr?'),
    mode: v('Wie habt ihr entschieden?', 'Wie habt ihr entschieden?'),
    einstimmig: v('einstimmig', 'alle waren dafür'),
    mehrheit: v('mit Mehrheit', 'die meisten waren dafür'),
    uneinig: v('uneinig', 'wir waren uns nicht einig'),
    show: v('Folge anzeigen', 'Folge zeigen'),
    consequence: v('Die Folge', 'Was dann passiert'),
    noWrong: v('Es gibt keine falsche Antwort.', 'Es gibt keine falsche Antwort.'),
    pickFirst: v('Bitte wählt zuerst eine Antwort.', 'Wählt zuerst eine Antwort.'),
  },
  collage: {
    title: v('Bildbeitrag', 'Bildbeitrag'),
    locked: v(
      'Sammelt zuerst alle drei Bild-Stücke. Diese Orte sind noch offen:',
      'Sammelt zuerst alle drei Bild-Stücke. Diese Orte fehlen noch:'
    ),
    intro: v(
      'Gestaltet aus euren drei Bild-Stücken ein gemeinsames Bild. Bild und Daten enthalten keinen Gruppennamen.',
      'Macht aus euren Bild-Stücken ein Bild. Euer Gruppenname kommt nicht ins Bild.'
    ),
    items: v('Bild-Stücke', 'Bild-Stücke'),
    lastItem: v('Mindestens ein Bild-Stück bleibt ausgewählt.', 'Ein Bild-Stück bleibt immer ausgewählt.'),
    layout: v('Anordnung', 'Anordnung'),
    reihe: v('Reihe', 'Reihe'),
    kreis: v('Kreis', 'Kreis'),
    stapel: v('Stapel', 'Stapel'),
    size: v('Größe in Prozent', 'Größe in Prozent'),
    mood: v('Farbstimmung', 'Farben'),
    morgen: v('Morgen', 'Morgen'),
    tag: v('Tag', 'Tag'),
    abend: v('Abend', 'Abend'),
    preview: v('Vorschau', 'Vorschau'),
    alt: v(
      'Collage aus {items}. Anordnung: {layout}. Farbstimmung: {mood}.',
      'Bild mit {items}. Anordnung: {layout}. Farben: {mood}.'
    ),
    png: v('Bild herunterladen (PNG)', 'Bild speichern (PNG)'),
    json: v('Daten herunterladen (JSON)', 'Daten speichern (JSON)'),
    error: v(
      'Das Bild konnte nicht erstellt werden. Bitte versucht es noch einmal.',
      'Das Bild hat nicht geklappt. Versucht es noch mal.'
    ),
  },
  settings: {
    title: v('Einstellungen', 'Einstellungen'),
    intro: v(
      'Änderungen gelten sofort und werden nur auf diesem Gerät gespeichert.',
      'Änderungen gelten sofort. Sie bleiben nur auf diesem Gerät.'
    ),
    readAloud: v('Vorlesen', 'Vorlesen'),
    readAloudOn: v('Vorlesen-Knöpfe anzeigen', 'Vorlesen-Knöpfe zeigen'),
    noVoice: v(
      'Vorlesen ist auf diesem Gerät nicht verfügbar: Es gibt keine deutsche Stimme, die ohne Internet funktioniert.',
      'Vorlesen geht auf diesem Gerät nicht. Es fehlt eine deutsche Stimme.'
    ),
    tempo: v('Tempo', 'Tempo'),
    ruhig: v('ruhig (ohne Bewegungen)', 'ruhig (ohne Bewegung)'),
    normal: v('normal', 'normal'),
    zuegig: v('zügig', 'schnell'),
    contrast: v('Kontrast', 'Kontrast'),
    standard: v('Standard', 'normal'),
    hoch: v('hoch', 'stark'),
    fontScale: v('Schriftgröße', 'Schriftgröße'),
    simple: v('Sprache', 'Sprache'),
    simpleOn: v('Einfache Sprache', 'Einfache Sprache'),
    deleteHeading: v('Daten löschen', 'Daten löschen'),
    deleteText: v(
      'Löscht Gruppenname, Fortschritt, Bild-Stücke und Einstellungen von diesem Gerät.',
      'Das löscht alles, was die App auf diesem Gerät gespeichert hat.'
    ),
    delete: v('Alles löschen', 'Alles löschen'),
    confirm: v(
      'Wirklich alles löschen? Das lässt sich nicht rückgängig machen.',
      'Wirklich alles löschen? Das geht nicht zurück.'
    ),
  },
  info: {
    title: v('Info', 'Info'),
    aboutHeading: v('Was ist das?', 'Was ist das?'),
    about: v(
      'Diese App ist ein Demonstrator der WeCreate GmbH. Sie zeigt, wie eine mobile Lern-App mit Spielelementen barrierearm, datensparsam und offline funktionieren kann. Orte, Aufgaben und Texte sind Platzhalter.',
      'Diese App ist eine Probe-App der WeCreate GmbH. Sie zeigt, wie eine Lern-App für alle funktioniert. Sie braucht kein Internet und sammelt keine Daten. Orte und Texte sind nur Beispiele.'
    ),
    fullHeading: v('Was die volle Anwendung zusätzlich bietet', 'Was die fertige App noch kann'),
    full: [
      v('mehr Orte, Aufgaben und Inhalte, von Fachleuten gestaltet', 'mehr Orte und Aufgaben'),
      v(
        'eine Übersicht für Lehrkräfte, ohne personenbezogene Daten',
        'eine Übersicht für Lehrkräfte ohne echte Namen'
      ),
      v(
        'Anmeldung über die Schul-Infrastruktur, wenn gewünscht',
        'eine Anmeldung über die Schule, wenn ihr das wollt'
      ),
      v(
        'Prüfung der Barrierefreiheit durch eine externe Stelle',
        'eine Prüfung durch Fachleute für Barrierefreiheit'
      ),
    ],
    offlineHeading: v('Offline nutzen und installieren', 'Ohne Internet nutzen'),
    install: v(
      'Ihr könnt die App über das Browser-Menü mit "Zum Startbildschirm hinzufügen" oder "Installieren" wie eine normale App starten.',
      'Im Browser-Menü findet ihr "Zum Startbildschirm". Dann startet die App wie jede andere App.'
    ),
    offlineReady: v('Offline bereit', 'Offline bereit'),
    offlineNotReady: v(
      'Noch nicht offline bereit. Öffnet die App einmal mit Internet und ladet die Seite neu.',
      'Noch nicht offline bereit. Öffnet die App einmal mit Internet.'
    ),
    a11yHeading: v('Erklärung zur Barrierefreiheit', 'Barrierefreiheit'),
    a11yTarget: v('Ziel: WCAG 2.1 Stufe AA (EN 301 549).', 'Ziel: WCAG 2.1 Stufe AA (EN 301 549).'),
    a11yStatus: v(
      'Stand: {status}. Es gab noch keine externe Prüfung.',
      'Stand: {status}. Fachleute haben noch nicht geprüft.'
    ),
    a11yLimits: v('Bekannte Einschränkungen:', 'Das geht noch nicht gut:'),
    a11yDate: v('Letzte Prüfung: {date}.', 'Letzte Prüfung: {date}.'),
    a11yFeedback: v('Hinweise zur Barrierefreiheit an: {email}', 'Hinweise bitte an: {email}'),
    imprintHeading: v('Impressum', 'Impressum'),
    privacyHeading: v('Datenschutz', 'Datenschutz'),
    licenseHeading: v('Lizenzen und Quellcode', 'Lizenzen und Quellcode'),
    license: v(
      'Der Quellcode steht unter der EUPL-1.2. Texte, Bilder und Dokumentation stehen unter CC BY-SA 4.0. Die Karte nutzt Daten von Natural Earth (gemeinfrei).',
      'Den Code dürft ihr nach der EUPL-1.2 nutzen. Texte und Bilder dürft ihr nach CC BY-SA 4.0 nutzen. Die Karte kommt von Natural Earth.'
    ),
    repo: v('Quellcode ansehen', 'Quellcode ansehen'),
  },
};

export const items: Item[] = [
  { id: 'schwibbogen', name: 'Schwibbogen', pictogram: 'schwibbogen' },
  { id: 'ziegelbogen', name: 'Ziegelbogen', pictogram: 'ziegelbogen' },
  { id: 'elbwelle', name: 'Elbwelle', pictogram: 'elbwelle' },
];

const memoryCards: PictogramId[] = ['berg', 'fichte', 'schlaegel', 'schwibbogen', 'schneeflocke', 'seilbahn'];

export const places: Place[] = [
  {
    id: 'fichtelberg',
    name: 'Fichtelberg (Erzgebirge)',
    lon: 12.954,
    lat: 50.429,
    item: 'schwibbogen',
    intro: v(
      'Der Fichtelberg ist mit 1215 Metern der höchste Berg Sachsens. Das Erzgebirge ist bekannt für Bergbau, Holzkunst und viel Schnee.',
      'Der Fichtelberg ist der höchste Berg in Sachsen. Das Erzgebirge ist bekannt für Bergbau. Es ist auch bekannt für Holzkunst und Schnee.'
    ),
    minigame: {
      type: 'memory',
      title: v('Was gehört zum Erzgebirge?', 'Was gehört zum Erzgebirge?'),
      instructions: v(
        'Deckt immer zwei Karten auf und findet alle sechs Paare. Ein falsches Paar bleibt sichtbar, bis ihr die nächste Karte wählt.',
        'Deckt immer zwei Karten auf. Findet alle sechs Paare. Ihr habt so viel Zeit, wie ihr braucht.'
      ),
      // fixed order, so the game never deals by chance (no random rewards) and tests stay stable
      cards: [0, 1, 3, 4, 2, 5, 3, 0, 5, 1, 4, 2].map((i) => memoryCards[i]),
    },
  },
  {
    id: 'goeltzschtal',
    name: 'Göltzschtalbrücke (Vogtland)',
    lon: 12.244,
    lat: 50.622,
    item: 'ziegelbogen',
    intro: v(
      'Die Göltzschtalbrücke im Vogtland trägt seit 1851 die Eisenbahn über das Tal der Göltzsch.',
      'Die Göltzschtalbrücke steht im Vogtland. Über die Brücke fährt seit 1851 die Eisenbahn.'
    ),
    minigame: {
      type: 'estimate',
      title: v(
        'Aus wie vielen Ziegeln besteht die Göltzschtalbrücke?',
        'Wie viele Ziegel hat die Göltzschtalbrücke?'
      ),
      hint: v(
        'Sie ist die größte Ziegelsteinbrücke der Welt und 78 Meter hoch.',
        'Sie ist die größte Ziegel-Brücke der Welt. Sie ist 78 Meter hoch.'
      ),
      answer: 26,
      min: 1,
      max: 50,
    },
  },
  {
    id: 'meissen',
    name: 'Meißen an der Elbe',
    lon: 13.47,
    lat: 51.166,
    item: 'elbwelle',
    intro: v(
      'Meißen liegt an der Elbe. Die Altstadt mit Burgberg und Dom ist über tausend Jahre alt.',
      'Meißen liegt an der Elbe. Die Altstadt ist über tausend Jahre alt.'
    ),
    minigame: {
      type: 'dilemma',
      title: v('Wie schützt Meißen sich vor Hochwasser?', 'Wie schützt sich Meißen vor Hochwasser?'),
      situation: v(
        'Bei Hochwasser kann die Elbe die Altstadt von Meißen überfluten. Die Stadt will sich besser schützen und hat drei Möglichkeiten. Ihr beratet als Gruppe, was die Stadt tun soll.',
        'Bei Hochwasser kann die Elbe die Altstadt überfluten. Die Stadt will sich besser schützen. Es gibt drei Ideen. Ihr beratet als Gruppe.'
      ),
      options: [
        {
          title: v('hohe Schutzmauer', 'eine hohe Mauer'),
          pro: v(
            'Die Mauer schützt die Altstadt dauerhaft und zuverlässig.',
            'Die Mauer schützt die Altstadt immer.'
          ),
          contra: v('Die Mauer versperrt den Blick auf den Fluss.', 'Man sieht den Fluss nicht mehr.'),
          consequence: v(
            'Die Stadt baut eine hohe Mauer. Die Altstadt ist bei Hochwasser sicher. Viele vermissen den Blick auf die Elbe.',
            'Die Stadt baut eine hohe Mauer. Die Altstadt ist sicher. Viele vermissen den Blick auf die Elbe.'
          ),
        },
        {
          title: v('mobile Schutzwände', 'Wände zum Aufbauen'),
          pro: v(
            'Der Blick auf die Elbe bleibt frei, solange kein Hochwasser kommt.',
            'Man sieht den Fluss weiter.'
          ),
          contra: v(
            'Die Wände sind teuer, und der Aufbau braucht vor jedem Hochwasser Zeit und Helfende.',
            'Die Wände sind teuer. Der Aufbau braucht Zeit und viele Helfer.'
          ),
          consequence: v(
            'Die Stadt kauft mobile Schutzwände. Der Blick bleibt frei. Bei jeder Warnung müssen viele Menschen beim Aufbau helfen.',
            'Die Stadt kauft Wände zum Aufbauen. Der Blick bleibt frei. Bei Hochwasser helfen viele beim Aufbau.'
          ),
        },
        {
          title: v('Flächen am Fluss freihalten', 'dem Fluss Platz lassen'),
          pro: v(
            'Der Fluss bekommt Raum, und das Wasser steigt weniger hoch.',
            'Das Wasser hat Platz und steigt weniger.'
          ),
          contra: v('Einige Gebäude am Ufer müssen umziehen.', 'Manche Häuser am Fluss müssen weg.'),
          consequence: v(
            'Die Stadt hält Flächen am Fluss frei. Das Wasser hat mehr Platz. Einige Familien und Betriebe ziehen an einen neuen Ort.',
            'Die Stadt lässt dem Fluss Platz. Das Wasser steigt weniger. Einige Familien ziehen um.'
          ),
        },
      ],
    },
  },
];
