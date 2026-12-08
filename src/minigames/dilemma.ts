import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { fill, ui } from '../content/content';
import type { Place } from '../content/types';
import { completePlace, startPlace, Store } from '../state';
import { ReadAloud } from '../ui/read-aloud';

const MODES = ['einstimmig', 'mehrheit', 'uneinig'] as const;

@Component({
  selector: 'app-dilemma',
  imports: [ReadAloud],
  template: `
    @let g = game();
    @let n = step();
    <h2>{{ store.t(g.title) }}</h2>
    <p>
      <span class="badge">{{ store.t(c.example) }}</span>
    </p>
    <p class="step">{{ stepLabel() }}</p>
    @if (n === 0) {
      <h3 #heading tabindex="-1">{{ store.t(c.situation) }}</h3>
      <div class="text-block">
        <p>{{ store.t(g.situation) }}</p>
        <app-read [text]="store.t(g.situation)" />
      </div>
    } @else if (n <= g.options.length) {
      @let o = g.options[n - 1];
      <h3 #heading tabindex="-1">{{ optionTitle(n - 1) }}</h3>
      <h4>{{ store.t(c.pro) }}</h4>
      <div class="text-block">
        <p>{{ store.t(o.pro) }}</p>
        <app-read [text]="store.t(o.pro)" />
      </div>
      <h4>{{ store.t(c.contra) }}</h4>
      <div class="text-block">
        <p>{{ store.t(o.contra) }}</p>
        <app-read [text]="store.t(o.contra)" />
      </div>
    } @else if (n === g.options.length + 1) {
      <fieldset>
        <legend #heading tabindex="-1">{{ store.t(c.choose) }}</legend>
        @for (o of g.options; track $index; let i = $index) {
          <label class="choice">
            <input type="radio" name="dilemma-option" [checked]="choice() === i" (change)="choice.set(i)" />
            {{ optionTitle(i) }}
          </label>
        }
      </fieldset>
    } @else if (n === g.options.length + 2) {
      <fieldset>
        <legend #heading tabindex="-1">{{ store.t(c.mode) }}</legend>
        @for (m of modes; track m) {
          <label class="choice">
            <input type="radio" name="dilemma-mode" [checked]="mode() === m" (change)="mode.set(m)" />
            {{ store.t(c[m]) }}
          </label>
        }
      </fieldset>
    } @else {
      @let chosen = g.options[choice() ?? 0];
      <h3 #heading tabindex="-1">{{ store.t(c.consequence) }}</h3>
      <div class="text-block">
        <p>{{ store.t(chosen.consequence) }}</p>
        <app-read [text]="store.t(chosen.consequence)" />
      </div>
    }
    @if (n <= g.options.length + 2) {
      <div class="actions">
        <button type="button" (click)="next()">
          {{ store.t(n === g.options.length + 2 ? c.show : c.next) }}
        </button>
      </div>
    }
    <p class="status" role="status">{{ message() }}</p>
  `,
})
export class Dilemma {
  protected readonly store = inject(Store);
  private readonly injector = inject(Injector);
  protected readonly c = ui.dilemma;
  protected readonly modes = MODES;
  readonly place = input.required<Place>();
  protected readonly game = computed(() => {
    const g = this.place().minigame;
    if (g.type !== 'dilemma') throw new Error(`${this.place().id} has no dilemma`);
    return g;
  });
  protected readonly step = signal(0);
  protected readonly choice = signal<number | null>(null);
  protected readonly mode = signal<(typeof MODES)[number] | null>(null);
  private readonly status = signal<'none' | 'pickFirst' | 'noWrong'>('none');
  private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');
  protected readonly message = computed(() => {
    const status = this.status();
    return status === 'none' ? '' : this.store.t(this.c[status]);
  });
  protected readonly stepLabel = computed(() =>
    fill(this.store.t(this.c.step), { n: this.step() + 1, total: this.game().options.length + 4 })
  );

  protected optionTitle(i: number) {
    return fill(this.store.t(this.c.option), { n: i + 1, title: this.store.t(this.game().options[i].title) });
  }

  protected next() {
    const n = this.step();
    const options = this.game().options.length;
    const missing =
      (n === options + 1 && this.choice() == null) || (n === options + 2 && this.mode() == null);
    this.status.set(missing ? 'pickFirst' : 'none');
    if (missing) return;
    const id = this.place().id;
    if (n === options + 2) {
      this.status.set('noWrong');
      this.store.update((s) => completePlace(s, id));
    } else {
      this.store.update((s) => startPlace(s, id));
    }
    this.step.set(n + 1);
    // the new step replaces the activated button, so focus moves to the step heading once rendered
    afterNextRender(() => this.heading()?.nativeElement.focus(), { injector: this.injector });
  }
}
