import { Component, computed, inject, input } from '@angular/core';

import { items, places, ui } from '../content/content';
import type { PlaceId } from '../content/types';
import { Dilemma } from '../minigames/dilemma';
import { Estimate } from '../minigames/estimate-game';
import { Memory } from '../minigames/memory-game';
import { Store } from '../state';
import { Picto } from '../ui/picto';
import { ReadAloud } from '../ui/read-aloud';

@Component({
  selector: 'app-place',
  imports: [Dilemma, Estimate, Memory, Picto, ReadAloud],
  template: `
    @let p = place();
    <p>
      <a class="link" href="#/karte">{{ store.t(c.back) }}</a>
    </p>
    <h1 tabindex="-1">{{ p.name }}</h1>
    <div class="text-block">
      <p>{{ store.t(p.intro) }}</p>
      <app-read [text]="store.t(p.intro)" />
    </div>
    @switch (p.minigame.type) {
      @case ('memory') {
        <app-memory [place]="p" />
      }
      @case ('estimate') {
        <app-estimate [place]="p" />
      }
      @case ('dilemma') {
        <app-dilemma [place]="p" />
      }
    }
    @if (store.state().places[p.id].status === 'erledigt') {
      <section class="panel" aria-labelledby="done-heading">
        <h2 id="done-heading">{{ store.t(c.doneHeading) }}</h2>
        <div class="text-block">
          <p>{{ store.t(c.doneText) }}</p>
          <app-read [text]="store.t(c.doneText) + ' ' + item().name" />
        </div>
        <figure>
          <app-picto [id]="item().pictogram" />
          <figcaption>{{ item().name }}</figcaption>
        </figure>
        <a class="button" href="#/karte">{{ store.t(c.back) }}</a>
      </section>
    }
  `,
})
export class PlaceScreen {
  protected readonly store = inject(Store);
  protected readonly c = ui.place;
  readonly id = input.required<PlaceId>();
  protected readonly place = computed(() => places.find((p) => p.id === this.id()) ?? places[0]);
  protected readonly item = computed(() => items.find((i) => i.id === this.place().item) ?? items[0]);
}
