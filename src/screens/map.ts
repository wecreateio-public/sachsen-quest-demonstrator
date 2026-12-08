import { Component, computed, inject } from '@angular/core';

import { fill, places, ui } from '../content/content';
import { OUTLINE_PATH, OUTLINE_VIEWBOX, project } from '../content/outline';
import { Nav } from '../nav';
import { Store } from '../state';
import { StateIcon } from '../ui/picto';
import { ReadAloud } from '../ui/read-aloud';

@Component({
  selector: 'app-map',
  imports: [ReadAloud, StateIcon],
  template: `
    <h1 tabindex="-1">{{ store.t(c.title) }}</h1>
    <div class="text-block">
      <p>{{ store.t(c.intro) }}</p>
      <app-read [text]="store.t(c.intro)" />
    </div>
    <p class="progress">{{ progress() }}</p>
    <svg class="map" role="img" [attr.aria-label]="store.t(c.image)" [attr.viewBox]="viewBox">
      <path class="land" [attr.d]="outline" />
      @for (m of markers; track m.id; let i = $index) {
        <g class="marker" aria-hidden="true" (click)="nav.go('#/ort/' + m.id)">
          <circle [attr.cx]="m.x" [attr.cy]="m.y" r="38" />
          <text [attr.x]="m.x" [attr.y]="m.y">{{ i + 1 }}</text>
        </g>
      }
    </svg>
    <h2>{{ store.t(c.places) }}</h2>
    <ul class="places">
      @for (p of places; track p.id; let i = $index) {
        <li>
          <a class="place" [href]="'#/ort/' + p.id">
            <span class="num" aria-hidden="true">{{ i + 1 }}</span>
            <span class="name"
              ><span class="vh">{{ i + 1 }}. </span>{{ p.name }}</span
            >
            <span>{{ store.t(c[p.minigame.type]) }}</span>
            <span class="state">
              <app-state-icon [status]="store.state().places[p.id].status" />
              {{ store.t(c[store.state().places[p.id].status]) }}
            </span>
          </a>
        </li>
      }
    </ul>
    <p>
      <a class="link" href="#/bildbeitrag">{{ store.t(c.collage) }}</a>
    </p>
  `,
})
export class MapScreen {
  protected readonly store = inject(Store);
  protected readonly nav = inject(Nav);
  protected readonly c = ui.map;
  protected readonly places = places;
  protected readonly viewBox = OUTLINE_VIEWBOX;
  protected readonly outline = OUTLINE_PATH;
  protected readonly markers = places.map((p) => {
    const [x, y] = project(p.lon, p.lat);
    return { id: p.id, x, y };
  });
  protected readonly progress = computed(() => {
    const done = Object.values(this.store.state().places).filter((p) => p.status === 'erledigt').length;
    return fill(this.store.t(this.c.progress), { n: done });
  });
}
