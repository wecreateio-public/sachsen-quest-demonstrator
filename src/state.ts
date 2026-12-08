import { Injectable, signal } from '@angular/core';

import { places } from './content/content';
import type { ItemId, PlaceId, Text } from './content/types';

export const STORAGE_KEY = 'sqd:v1';

export const TEMPOS = ['ruhig', 'normal', 'zuegig'] as const;
export const CONTRASTS = ['standard', 'hoch'] as const;
export const FONT_SCALES = [100, 125, 150] as const;
const STATUSES = ['offen', 'begonnen', 'erledigt'] as const;
export const LAYOUTS = ['reihe', 'kreis', 'stapel'] as const;
export const MOODS = ['morgen', 'tag', 'abend'] as const;

export type Settings = {
  readAloud: boolean;
  tempo: (typeof TEMPOS)[number];
  contrast: (typeof CONTRASTS)[number];
  fontScale: (typeof FONT_SCALES)[number];
  simple: boolean;
};
export type PlaceProgress = { status: (typeof STATUSES)[number]; attempts: number; hints: number };
export type Collage = {
  items: ItemId[];
  layout: (typeof LAYOUTS)[number];
  size: number;
  mood: (typeof MOODS)[number];
};
export type State = {
  group: string | null;
  settings: Settings;
  places: Record<PlaceId, PlaceProgress>;
  items: ItemId[];
  collage: Collage;
};

const ITEM_IDS = places.map((p) => p.item);

export function defaults(prefersMoreContrast: boolean): State {
  const open: PlaceProgress = { status: 'offen', attempts: 0, hints: 0 };
  return {
    group: null,
    settings: {
      readAloud: false,
      tempo: 'normal',
      contrast: prefersMoreContrast ? 'hoch' : 'standard',
      fontScale: 100,
      simple: false,
    },
    places: { fichtelberg: open, goeltzschtal: open, meissen: open },
    items: [],
    collage: { items: [...ITEM_IDS], layout: 'reihe', size: 80, mood: 'tag' },
  };
}

/** Trimmed group name of 1 to 30 characters, else null. */
export function groupName(input: string): string | null {
  const name = input.trim();
  return name.length >= 1 && name.length <= 30 ? name : null;
}

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (typeof v === 'object' && v != null ? (v as Raw) : {});
const pick = <T>(value: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;
const bool = (value: unknown, fallback: boolean) => (typeof value === 'boolean' ? value : fallback);
const count = (value: unknown) => (Number.isInteger(value) && (value as number) >= 0 ? (value as number) : 0);
const itemList = (value: unknown, fallback: ItemId[]) =>
  Array.isArray(value) && value.every((i) => ITEM_IDS.includes(i))
    ? [...new Set(value as ItemId[])]
    : fallback;

/** Merges every valid field of a stored JSON value over `base`. */
export function parse(raw: string | null, base: State): State {
  let stored: Raw;
  try {
    stored = obj(JSON.parse(raw ?? 'null'));
  } catch {
    return base;
  }
  const s = obj(stored['settings']);
  const c = obj(stored['collage']);
  const p = obj(stored['places']);
  const group = stored['group'];
  const progress = (id: PlaceId): PlaceProgress => {
    const one = obj(p[id]);
    return {
      status: pick(one['status'], STATUSES, 'offen'),
      attempts: count(one['attempts']),
      hints: count(one['hints']),
    };
  };
  const collageItems = itemList(c['items'], base.collage.items);
  return {
    group: typeof group === 'string' && groupName(group) === group ? group : base.group,
    settings: {
      readAloud: bool(s['readAloud'], base.settings.readAloud),
      tempo: pick(s['tempo'], TEMPOS, base.settings.tempo),
      contrast: pick(s['contrast'], CONTRASTS, base.settings.contrast),
      fontScale: pick(s['fontScale'], FONT_SCALES, base.settings.fontScale),
      simple: bool(s['simple'], base.settings.simple),
    },
    places: {
      fichtelberg: progress('fichtelberg'),
      goeltzschtal: progress('goeltzschtal'),
      meissen: progress('meissen'),
    },
    items: itemList(stored['items'], base.items),
    collage: {
      items: collageItems.length > 0 ? collageItems : base.collage.items,
      layout: pick(c['layout'], LAYOUTS, base.collage.layout),
      size:
        Number.isInteger(c['size']) && (c['size'] as number) >= 60 && (c['size'] as number) <= 100
          ? (c['size'] as number)
          : base.collage.size,
      mood: pick(c['mood'], MOODS, base.collage.mood),
    },
  };
}

const withPlace = (s: State, id: PlaceId, change: Partial<PlaceProgress>): State => ({
  ...s,
  places: { ...s.places, [id]: { ...s.places[id], ...change } },
});

export const startPlace = (s: State, id: PlaceId): State =>
  s.places[id].status === 'offen' ? withPlace(s, id, { status: 'begonnen' }) : s;

export const countAttempt = (s: State, id: PlaceId): State =>
  withPlace(startPlace(s, id), id, { attempts: s.places[id].attempts + 1 });

export const countHint = (s: State, id: PlaceId): State =>
  withPlace(startPlace(s, id), id, { hints: s.places[id].hints + 1 });

export function completePlace(s: State, id: PlaceId): State {
  const item = places.find((p) => p.id === id)?.item;
  const owned = item == null || s.items.includes(item) ? s.items : [...s.items, item];
  return { ...withPlace(s, id, { status: 'erledigt' }), items: owned };
}

const prefersMoreContrast = () => globalThis.matchMedia?.('(prefers-contrast: more)').matches ?? false;

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class Store {
  readonly state = signal(parse(readStorage(), defaults(prefersMoreContrast())));

  update(change: (s: State) => State) {
    this.state.set(change(this.state()));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
    } catch {
      // private mode or full storage must not break play; progress then lives until reload
    }
  }

  reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // nothing stored that could be removed
    }
    this.state.set(defaults(prefersMoreContrast()));
  }

  /** The shown variant of a UI text. */
  t(text: Text): string {
    return this.state().settings.simple ? text.simple : text.text;
  }
}
