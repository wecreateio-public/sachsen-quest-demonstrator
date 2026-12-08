import { Component, input } from '@angular/core';

import { pictograms } from '../content/pictograms';
import type { PictogramId } from '../content/types';

/** Decorative pictogram; the surrounding text names it. */
@Component({
  selector: 'app-picto',
  template: `
    <svg class="picto" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      @for (d of pictograms[id()].paths; track $index) {
        <path [attr.d]="d" />
      }
      @for (d of pictograms[id()].accent; track $index) {
        <path class="accent" [attr.d]="d" />
      }
    </svg>
  `,
  styles: ':host { display: inline-flex; flex: none; }',
})
export class Picto {
  protected readonly pictograms = pictograms;
  readonly id = input.required<PictogramId>();
}

/** Status icon next to the status text of a place. */
@Component({
  selector: 'app-state-icon',
  template: `
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8" />
      @if (status() === 'begonnen') {
        <path class="fill" d="M10 2 A8 8 0 0 1 10 18 Z" />
      }
      @if (status() === 'erledigt') {
        <path d="M5.5 10.5 L8.5 13.5 L14.5 7" />
      }
    </svg>
  `,
  styles: ':host { display: inline-flex; }',
})
export class StateIcon {
  readonly status = input.required<'offen' | 'begonnen' | 'erledigt'>();
}
