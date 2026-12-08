import { parseHash } from './nav';

it('opens the map instead of start or an unknown hash once a group is stored', () => {
  expect(['#/', '', '#/unbekannt', '#/ort/dresden'].map((h) => parseHash(h, true).screen)).toEqual([
    'karte',
    'karte',
    'karte',
    'karte',
  ]);
  expect(parseHash('#/unbekannt', false)).toEqual({ screen: 'start' });
  expect(parseHash('#/ort/meissen', true)).toEqual({ screen: 'ort', place: 'meissen' });
});
