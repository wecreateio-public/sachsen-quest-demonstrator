import { fill, items, ui } from '../content/content';
import type { ItemId, Text } from '../content/types';
import type { Collage } from '../state';

export function altText(
  t: (text: Text) => string,
  selected: ItemId[],
  layout: Collage['layout'],
  mood: Collage['mood']
) {
  const names = items.filter((i) => selected.includes(i.id)).map((i) => i.name);
  return fill(t(ui.collage.alt), {
    items: names.join(', '),
    layout: t(ui.collage[layout]),
    mood: t(ui.collage[mood]),
  });
}

/** Toggles an item in content order; the last selected item stays. */
export function toggleItem(selected: ItemId[], id: ItemId): ItemId[] {
  const next = selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id];
  return next.length === 0 ? selected : items.map((i) => i.id).filter((i) => next.includes(i));
}

export function metadata(selected: ItemId[], id: string, createdAt: Date) {
  return { id, createdAt: createdAt.toISOString(), kind: 'item-collage', items: selected };
}
