import { computed, Injectable, inject, signal } from '@angular/core';

import { places } from './content/content';
import type { PlaceId } from './content/types';
import { Store } from './state';

const SCREENS = ['karte', 'bildbeitrag', 'einstellungen', 'info'] as const;

export type Route = { screen: 'start' | (typeof SCREENS)[number] } | { screen: 'ort'; place: PlaceId };

/** The screen for a URL hash; unknown hashes fall back to the map, or to the start screen without group. */
export function parseHash(hash: string, hasGroup: boolean): Route {
  const path = hash.replace(/^#\/?/, '');
  const screen = SCREENS.find((s) => s === path);
  if (screen != null) return { screen };
  const place = places.find((p) => `ort/${p.id}` === path);
  if (place != null) return { screen: 'ort', place: place.id };
  return { screen: hasGroup ? 'karte' : 'start' };
}

@Injectable({ providedIn: 'root' })
export class Nav {
  private readonly store = inject(Store);
  private readonly hash = signal(location.hash);
  readonly route = computed(() => parseHash(this.hash(), this.store.state().group != null), {
    equal: (a, b) => JSON.stringify(a) === JSON.stringify(b),
  });

  constructor() {
    addEventListener('hashchange', () => this.hash.set(location.hash));
  }

  go(hash: string) {
    location.hash = hash;
    this.hash.set(hash);
  }
}
