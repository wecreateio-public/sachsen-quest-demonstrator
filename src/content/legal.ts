import type { Text } from './types';

/** Public repository; empty hides the link. */
export const REPO_URL = 'https://github.com/wecreateio-public/sachsen-quest-demonstrator';
/** Contact for Impressum and accessibility feedback; empty hides it. */
export const CONTACT_EMAIL = 'bjoern.bloss@wecreate.world';
/** How the hosting provider logs server access; empty shows the pending note. */
export const HOSTING_NOTE =
  'Die App liegt auf Servern der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, die in unserem Auftrag arbeitet. Beim Aufruf verarbeitet der Server technisch eure IP-Adresse, um die Dateien auszuliefern (Art. 6 Abs. 1 lit. f DSGVO). Der Webserver der App speichert keine Zugriffsprotokolle.';

export const imprint = {
  company: 'WeCreate GmbH',
  address: ['c/o SpinLab, Halle 7', 'Spinnereistraße 7', '04179 Leipzig'],
  managers: 'Geschäftsführer: Björn Bloß, Enrico Hofmann',
  register: 'Registergericht: Amtsgericht Leipzig, HRB 39487',
  vat: 'Umsatzsteuer-Identifikationsnummer: DE347682698',
  contact: 'E-Mail:',
};

export const privacy = {
  controller:
    'Verantwortlich: WeCreate GmbH, c/o SpinLab, Halle 7, Spinnereistraße 7, 04179 Leipzig (Kontakt siehe Impressum).',
  storage:
    'Diese App speichert Gruppenname, Spielstand, Bild-Stücke und Einstellungen nur im lokalen Speicher (localStorage) eures Browsers unter dem Schlüssel "sqd:v1". Die App verwendet keine Cookies, kein Konto und keine Analyse-Werkzeuge.',
  transfer:
    'Die App sendet keine Daten an uns oder an Dritte. Bilder und Daten, die ihr herunterladet, bleiben auf eurem Gerät und enthalten keinen Gruppennamen.',
  deletion: 'Ihr könnt alle gespeicherten Daten jederzeit unter Einstellungen mit "Alles löschen" entfernen.',
  hostingPending: 'Angaben zum Hosting und zu Server-Protokollen werden vor der Veröffentlichung ergänzt.',
  rights:
    'Ihr habt das Recht auf Auskunft, Berichtigung, Löschung und Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 15 bis 21 und 77 DSGVO).',
};

/** Accessibility statement data, updated from `docs/barrierefreiheit.md` after each check. */
export const statement: { status: Text; limits: Text[]; date: string } = {
  status: { text: 'teilweise konform', simple: 'teilweise konform' },
  limits: [
    {
      text: 'Die Vorlesefunktion hängt von den Stimmen des Geräts ab und fehlt ohne lokale deutsche Stimme.',
      simple: 'Vorlesen geht nur mit einer deutschen Stimme auf dem Gerät.',
    },
    {
      text: 'Eine Prüfung mit Screenreadern auf echten Geräten steht noch aus.',
      simple: 'Ein Test mit Screenreadern auf echten Geräten fehlt noch.',
    },
    {
      text: 'Die automatischen Prüfungen liefen nur in Chromium; erzwungene Farben wurden nur emuliert.',
      simple: 'Die Tests liefen nur im Browser Chromium.',
    },
    {
      text: 'axe findet nur einen Teil möglicher Barrieren; Verständlichkeit und Ansagen von Screenreadern prüft es nicht.',
      simple: 'Automatische Tests finden nicht alle Probleme.',
    },
  ],
  date: '8. Dezember 2026 (automatische Prüfungen)',
};
