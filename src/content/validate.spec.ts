import { items, places, ui } from './content';
import { statement } from './legal';
import { pictograms } from './pictograms';
import type { Place } from './types';
import { validate, type Content } from './validate';

const real: Content = { ui, places, items, pictograms, statement };

it('accepts the shipped content', () => {
  expect(validate(real)).toEqual([]);
});

it('names a text without simple variant', () => {
  const broken = { ...real, ui: { ...ui, start: { ...ui.start, hint: { text: 'Hinweis', simple: '' } } } };
  expect(validate(broken)).toEqual(['ui.start.hint: missing simple variant']);
});

it('rejects a simple sentence longer than 12 words', () => {
  const simple = 'Eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn. Kurz.';
  const broken = { ...real, ui: { ...ui, map: { ...ui.map, intro: { text: 'x', simple } } } };
  expect(validate(broken)).toEqual(['ui.map.intro: simple sentence with 13 words (max 12)']);
});

it('names a place with an unknown minigame type or item', () => {
  const quiz = { ...places[0], minigame: { type: 'quiz' }, item: 'krone' } as unknown as Place;
  expect(validate({ ...real, places: [quiz, ...places.slice(1)] })).toEqual([
    'place fichtelberg: unknown minigame type "quiz"',
    'place fichtelberg: unknown item "krone"',
  ]);
});

it('rejects a pictogram without text alternative', () => {
  const berg = { ...pictograms.berg, alt: { text: '', simple: '' } };
  expect(validate({ ...real, pictograms: { ...pictograms, berg } })).toContain(
    'pictograms.berg.alt: missing text alternative'
  );
});
