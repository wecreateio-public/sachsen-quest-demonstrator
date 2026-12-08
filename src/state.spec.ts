import { TestBed } from '@angular/core/testing';

import {
  completePlace,
  countAttempt,
  defaults,
  groupName,
  parse,
  startPlace,
  Store,
  STORAGE_KEY,
} from './state';

beforeEach(() => localStorage.clear());

it('accepts a trimmed group name of 1 to 30 characters only', () => {
  expect(groupName('  Die Eulen  ')).toBe('Die Eulen');
  expect(groupName('x'.repeat(30))).toBe('x'.repeat(30));
  expect(groupName('   ')).toBeNull();
  expect(groupName('x'.repeat(31))).toBeNull();
});

it('defaults contrast to hoch only when the browser prefers more contrast', () => {
  expect(defaults(true).settings.contrast).toBe('hoch');
  expect(defaults(false).settings).toEqual({
    readAloud: false,
    tempo: 'normal',
    contrast: 'standard',
    fontScale: 100,
    simple: false,
  });
});

it('falls back to defaults for missing, corrupt or invalid stored values', () => {
  const base = defaults(false);
  expect(parse(null, base)).toEqual(base);
  expect(parse('{not json', base)).toEqual(base);
  expect(parse('{"group": 5, "settings": {"fontScale": 999, "tempo": "ruhig"}}', base)).toEqual({
    ...base,
    settings: { ...base.settings, tempo: 'ruhig' },
  });
});

it('restores a stored state', () => {
  const stored = completePlace({ ...defaults(false), group: 'Die Biber' }, 'meissen');
  expect(parse(JSON.stringify(stored), defaults(true))).toEqual(stored);
});

it('starts an open place on first input only', () => {
  const started = startPlace(defaults(false), 'meissen');
  expect(started.places.meissen.status).toBe('begonnen');
  expect(startPlace(completePlace(started, 'meissen'), 'meissen').places.meissen.status).toBe('erledigt');
});

it('awards the item exactly once and keeps attempts', () => {
  const once = completePlace(countAttempt(defaults(false), 'goeltzschtal'), 'goeltzschtal');
  const twice = completePlace(once, 'goeltzschtal');
  expect(twice.items).toEqual(['ziegelbogen']);
  expect(twice.places.goeltzschtal).toEqual({ status: 'erledigt', attempts: 1, hints: 0 });
});

it('stores only after a change and leaves nothing stored after reset', () => {
  const store = TestBed.inject(Store);
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  store.update((s) => ({ ...s, group: 'Team Blau' }));
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}').group).toBe('Team Blau');
  store.reset();
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  expect(store.state().group).toBeNull();
});

it('shows the simple variant when Einfache Sprache is on', () => {
  const store = TestBed.inject(Store);
  const text = { text: 'Standard', simple: 'Einfach' };
  expect(store.t(text)).toBe('Standard');
  store.update((s) => ({ ...s, settings: { ...s.settings, simple: true } }));
  expect(store.t(text)).toBe('Einfach');
});
