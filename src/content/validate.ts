import type { Item, Pictogram, PictogramId, Place, Text } from './types';

export type Content = {
  ui: object;
  places: Place[];
  items: Item[];
  pictograms: Record<PictogramId, Pictogram>;
  statement: object;
};

const MAX_SIMPLE_WORDS = 12;
const MINIGAMES = ['memory', 'estimate', 'dilemma'];

const isText = (node: unknown): node is Text => typeof node === 'object' && node != null && 'text' in node;

/** Returns one message per content rule violation; empty means valid. */
export function validate(content: Content): string[] {
  const errors: string[] = [];
  const texts = (node: unknown, path: string) => {
    if (isText(node)) {
      if (!node.text) errors.push(`${path}: missing standard variant`);
      if (!node.simple) errors.push(`${path}: missing simple variant`);
      for (const sentence of (node.simple ?? '').split(/[.!?]+(?:\s|$)/)) {
        const words = sentence.split(/\s+/).filter(Boolean).length;
        if (words > MAX_SIMPLE_WORDS) errors.push(`${path}: simple sentence with ${words} words (max 12)`);
      }
    } else if (typeof node === 'object' && node != null) {
      for (const [key, child] of Object.entries(node)) texts(child, `${path}.${key}`);
    }
  };
  for (const [id, pictogram] of Object.entries(content.pictograms)) {
    if (!pictogram.alt?.text) errors.push(`pictograms.${id}.alt: missing text alternative`);
    else texts(pictogram.alt, `pictograms.${id}.alt`);
  }
  texts(content.ui, 'ui');
  texts(content.statement, 'statement');
  for (const item of content.items) {
    if (!(item.pictogram in content.pictograms))
      errors.push(`item ${item.id}: unknown pictogram "${item.pictogram}"`);
  }
  for (const place of content.places) {
    if (!MINIGAMES.includes(place.minigame.type)) {
      errors.push(`place ${place.id}: unknown minigame type "${place.minigame.type}"`);
    }
    if (!content.items.some((i) => i.id === place.item))
      errors.push(`place ${place.id}: unknown item "${place.item}"`);
    texts(place.intro, `place ${place.id}.intro`);
    if (MINIGAMES.includes(place.minigame.type)) texts(place.minigame, `place ${place.id}.minigame`);
  }
  return errors;
}
