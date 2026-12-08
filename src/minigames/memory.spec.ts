import type { PictogramId } from '../content/types';
import { cardState, flip, newGame, type Flip } from './memory';

const cards: PictogramId[] = ['berg', 'fichte', 'berg', 'fichte'];

it('keeps a found pair open and counts one attempt per turn', () => {
  const { game, result } = play(0, 2);
  expect(result).toBe('pair');
  expect([cardState(game, 0), cardState(game, 2), cardState(game, 1)]).toEqual(['found', 'found', 'hidden']);
  expect(game.attempts).toBe(1);
});

it('leaves a mismatch visible until the next activation starts a new turn', () => {
  const mismatch = play(0, 1);
  expect(mismatch.result).toBe('noPair');
  expect([cardState(mismatch.game, 0), cardState(mismatch.game, 1)]).toEqual(['open', 'open']);
  const next = flip(mismatch.game, 1);
  expect(next.result).toBe('first');
  expect([cardState(next.game, 0), cardState(next.game, 1)]).toEqual(['hidden', 'open']);
  expect(next.game.attempts).toBe(1);
});

it('ignores a card open in the current turn or already found', () => {
  expect(play(0, 0).result).toBe('ignored');
  expect(play(0, 2, 0).result).toBe('ignored');
  expect(play(0, 0).game.attempts).toBe(0);
});

it('ends when all pairs are found', () => {
  expect(play(0, 2, 1).result).toBe('first');
  expect(play(0, 2, 1, 3).result).toBe('done');
});

function play(...indices: number[]): Flip {
  return indices.reduce((acc: Flip, i) => flip(acc.game, i), { game: newGame(cards), result: 'ignored' });
}
