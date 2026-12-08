import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';

import { fill, ui } from '../content/content';
import { pictograms } from '../content/pictograms';
import type { PictogramId, Place, Text } from '../content/types';
import { completePlace, countAttempt, startPlace, Store } from '../state';
import { Picto } from '../ui/picto';
import { ReadAloud } from '../ui/read-aloud';
import { cardState, flip, type FlipResult, newGame } from './memory';

@Component({
  selector: 'app-memory',
  imports: [Picto, ReadAloud],
  template: `
    @let g = game();
    <h2>{{ store.t(minigame().title) }}</h2>
    <div class="text-block">
      <p>{{ store.t(minigame().instructions) }}</p>
      <app-read [text]="store.t(minigame().instructions)" />
    </div>
    <p class="hint">{{ store.t(c.keys) }}</p>
    <ul class="cards" (keydown)="move($event)">
      @for (card of g.cards; track $index; let i = $index) {
        @let state = cardState(g, i);
        <li>
          <button
            type="button"
            class="card"
            [attr.data-state]="state"
            [attr.aria-disabled]="state === 'found' ? 'true' : null"
            [attr.aria-label]="label(card, i, state)"
            (click)="activate(i)"
          >
            @if (state === 'hidden') {
              <span class="mark" aria-hidden="true">?</span>
              <span>{{ fillN(c.hiddenFace, i) }}</span>
            } @else {
              <app-picto [id]="card" />
              <span>{{ store.t(pictograms[card].alt) }}</span
              >&ngsp;
              @if (state === 'found') {
                <span class="tag">{{ store.t(c.found) }}</span>
              }
            }
          </button>
        </li>
      }
    </ul>
    <div class="text-block">
      <p class="status" role="status">{{ message() }}</p>
      @if (message()) {
        <app-read [text]="message()" />
      }
    </div>
  `,
})
export class Memory {
  protected readonly store = inject(Store);
  protected readonly c = ui.memory;
  protected readonly pictograms = pictograms;
  protected readonly cardState = cardState;
  readonly place = input.required<Place>();
  protected readonly minigame = computed(() => {
    const g = this.place().minigame;
    if (g.type !== 'memory') throw new Error(`${this.place().id} has no memory game`);
    return g;
  });
  protected readonly game = linkedSignal(() => newGame(this.minigame().cards));
  private readonly last = signal<{ result: Exclude<FlipResult, 'ignored'>; card: PictogramId } | null>(null);
  protected readonly message = computed(() => {
    const last = this.last();
    if (last == null) return '';
    const t = (text: Text) => this.store.t(text);
    const name = t(pictograms[last.card].alt);
    return {
      first: fill(t(this.c.first), { name }),
      pair: t(this.c.pair),
      noPair: t(this.c.noPair),
      done: `${t(this.c.pair)} ${t(this.c.done)}`,
    }[last.result];
  });

  protected fillN(text: Text, i: number) {
    return fill(this.store.t(text), { n: i + 1 });
  }

  protected label(card: PictogramId, i: number, state: 'hidden' | 'open' | 'found') {
    const text = { hidden: this.c.cardHidden, open: this.c.cardOpen, found: this.c.cardFound }[state];
    return fill(this.store.t(text), { n: i + 1, name: this.store.t(pictograms[card].alt) });
  }

  protected move(event: KeyboardEvent) {
    const cards = [...(event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('.card')];
    const i = cards.indexOf(event.target as HTMLElement);
    const cols = cards.filter((c) => c.offsetTop === cards[0]?.offsetTop).length;
    const moves: Record<string, number> = {
      ArrowLeft: i - 1,
      ArrowRight: i + 1,
      ArrowUp: i - cols,
      ArrowDown: i + cols,
      Home: 0,
      End: cards.length - 1,
    };
    const target = i < 0 ? undefined : cards[moves[event.key] ?? -1];
    if (target == null) return;
    event.preventDefault();
    target.focus();
  }

  protected activate(index: number) {
    const id = this.place().id;
    const { game, result } = flip(this.game(), index);
    if (result === 'ignored') return;
    this.game.set(game);
    this.last.set({ result, card: game.cards[index] });
    this.store.update((s) => {
      if (result === 'first') return startPlace(s, id);
      return result === 'done' ? completePlace(countAttempt(s, id), id) : countAttempt(s, id);
    });
  }
}
