import type { PictogramId } from '../content/types';

/** `open` holds the cards flipped in the current turn; a mismatch keeps 2 until the next activation. */
export type MemoryGame = { cards: PictogramId[]; found: boolean[]; open: number[]; attempts: number };
export type FlipResult = 'ignored' | 'first' | 'pair' | 'noPair' | 'done';
export type Flip = { game: MemoryGame; result: FlipResult };

export const newGame = (cards: PictogramId[]): MemoryGame => ({
  cards,
  found: cards.map(() => false),
  open: [],
  attempts: 0,
});

export function cardState(game: MemoryGame, index: number): 'hidden' | 'open' | 'found' {
  if (game.found[index]) return 'found';
  return game.open.includes(index) ? 'open' : 'hidden';
}

export function flip(game: MemoryGame, index: number): Flip {
  const turnOpen = game.open.length === 1 && game.open[0] === index;
  if (game.found[index] || turnOpen) return { game, result: 'ignored' };
  if (game.open.length !== 1) return { game: { ...game, open: [index] }, result: 'first' };
  const first = game.open[0];
  const attempts = game.attempts + 1;
  if (game.cards[first] !== game.cards[index]) {
    return { game: { ...game, open: [first, index], attempts }, result: 'noPair' };
  }
  const found = game.found.map((f, i) => f || i === first || i === index);
  return { game: { ...game, found, open: [], attempts }, result: found.every(Boolean) ? 'done' : 'pair' };
}
