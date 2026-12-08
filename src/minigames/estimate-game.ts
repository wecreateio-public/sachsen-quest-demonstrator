import { Component, computed, inject, input, signal } from '@angular/core';

import { fill, ui } from '../content/content';
import type { Place } from '../content/types';
import { completePlace, countAttempt, countHint, startPlace, Store } from '../state';
import { ReadAloud } from '../ui/read-aloud';
import { type Band, feedback, parseEstimate } from './estimate';

@Component({
  selector: 'app-estimate',
  imports: [ReadAloud],
  template: `
    @let g = game();
    <h2>{{ store.t(g.title) }}</h2>
    <div class="field">
      <label for="estimate-number">{{ store.t(c.field) }}</label>
      <div class="inline-row">
        <input
          id="estimate-number"
          #number
          type="number"
          inputmode="numeric"
          step="1"
          [min]="g.min"
          [max]="g.max"
          [value]="value()"
          (input)="input(number.value)"
          [attr.aria-invalid]="invalid() ? 'true' : null"
          [attr.aria-describedby]="invalid() ? 'estimate-status' : null"
        />
        <span aria-hidden="true">{{ store.t(c.unit) }}</span>
      </div>
    </div>
    <div class="field">
      <label for="estimate-range">{{ store.t(c.range) }}</label>
      <input
        id="estimate-range"
        #range
        type="range"
        step="1"
        [min]="g.min"
        [max]="g.max"
        [value]="rangeValue()"
        (input)="input(range.value)"
      />
    </div>
    <div class="actions">
      <button type="button" (click)="check()">{{ store.t(c.check) }}</button>
      <button type="button" class="secondary" (click)="showHint()">{{ store.t(c.showHint) }}</button>
      @if (attempts() >= 3) {
        <button type="button" class="secondary" (click)="resolve()">{{ store.t(c.resolve) }}</button>
      }
    </div>
    @if (hint()) {
      <div class="text-block">
        <p>{{ store.t(g.hint) }}</p>
        <app-read [text]="store.t(g.hint)" />
      </div>
    }
    <div class="text-block">
      <p id="estimate-status" class="status" [class.error]="invalid()" role="status">{{ message() }}</p>
      @if (message()) {
        <app-read [text]="message()" />
      }
    </div>
  `,
})
export class Estimate {
  protected readonly store = inject(Store);
  protected readonly c = ui.estimate;
  readonly place = input.required<Place>();
  protected readonly game = computed(() => {
    const g = this.place().minigame;
    if (g.type !== 'estimate') throw new Error(`${this.place().id} has no estimate game`);
    return g;
  });
  protected readonly value = signal('25');
  protected readonly rangeValue = computed(
    () => parseEstimate(this.value(), this.game().min, this.game().max) ?? 25
  );
  protected readonly hint = signal(false);
  protected readonly invalid = signal(false);
  private readonly result = signal<{ band: Band; value: number } | 'resolved' | null>(null);
  protected readonly attempts = computed(() => this.store.state().places[this.place().id].attempts);
  protected readonly message = computed(() => {
    const r = this.result();
    if (this.invalid()) return this.store.t(this.c.error);
    if (r == null) return '';
    if (r === 'resolved') return this.store.t(this.c.answer);
    const band = fill(this.store.t(this.c[r.band]), { value: r.value });
    return r.band === 'veryClose' ? `${band} ${this.store.t(this.c.answer)}` : band;
  });

  protected input(value: string) {
    this.value.set(value);
    this.store.update((s) => startPlace(s, this.place().id));
  }

  protected check() {
    const id = this.place().id;
    const value = parseEstimate(this.value(), this.game().min, this.game().max);
    this.invalid.set(value == null);
    if (value == null) {
      this.store.update((s) => startPlace(s, id));
      return;
    }
    const band = feedback(value, this.game().answer);
    this.result.set({ band, value });
    this.store.update((s) =>
      band === 'veryClose' ? completePlace(countAttempt(s, id), id) : countAttempt(s, id)
    );
  }

  protected showHint() {
    this.hint.set(true);
    this.store.update((s) => countHint(s, this.place().id));
  }

  protected resolve() {
    this.invalid.set(false);
    this.result.set('resolved');
    this.store.update((s) => completePlace(s, this.place().id));
  }
}
