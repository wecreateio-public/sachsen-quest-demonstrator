import { ui } from '../content/content';
import type { Text } from '../content/types';
import { altText, metadata, toggleItem } from './collage';

const standard = (t: Text) => t.text;

it('names items, layout and mood in the text alternative', () => {
  expect(altText(standard, ['schwibbogen', 'ziegelbogen', 'elbwelle'], 'kreis', 'abend')).toBe(
    'Collage aus Schwibbogen, Ziegelbogen, Elbwelle. Anordnung: Kreis. Farbstimmung: Abend.'
  );
  expect(altText((t) => t.simple, ['elbwelle'], 'reihe', 'tag')).toBe(
    `Bild mit Elbwelle. Anordnung: ${ui.collage.reihe.simple}. Farben: Tag.`
  );
});

it('keeps the last selected item and the content order', () => {
  expect(toggleItem(['elbwelle'], 'elbwelle')).toEqual(['elbwelle']);
  expect(toggleItem(['elbwelle'], 'schwibbogen')).toEqual(['schwibbogen', 'elbwelle']);
  expect(toggleItem(['schwibbogen', 'elbwelle'], 'schwibbogen')).toEqual(['elbwelle']);
});

it('writes metadata with exactly id, createdAt, kind and items', () => {
  const meta = metadata(['ziegelbogen'], 'id-1', new Date('2026-12-08T10:00:00Z'));
  expect(meta).toEqual({
    id: 'id-1',
    createdAt: '2026-12-08T10:00:00.000Z',
    kind: 'item-collage',
    items: ['ziegelbogen'],
  });
});
