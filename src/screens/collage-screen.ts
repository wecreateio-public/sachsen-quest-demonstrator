import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';

import { items, places, ui } from '../content/content';
import { pictograms } from '../content/pictograms';
import type { ItemId } from '../content/types';
import { type Collage, LAYOUTS, MOODS, Store } from '../state';
import { altText, metadata, toggleItem } from './collage';

const SIZE = 512;
const EXPORT_SIZE = 2048;
const PALETTES: Record<Collage['mood'], { bg: string; card: string; fg: string; accent: string }> = {
  morgen: { bg: '#fbe3d2', card: '#fff6ee', fg: '#5b2a1a', accent: '#d9603b' },
  tag: { bg: '#d7ecf7', card: '#f5fbff', fg: '#123b52', accent: '#1f7a4d' },
  abend: { bg: '#2b1f4a', card: '#3e2f66', fg: '#f6e7c1', accent: '#f2a541' },
};

function positions(count: number, layout: Collage['layout'], box: number): [number, number][] {
  const c = SIZE / 2;
  return Array.from({ length: count }, (_, i) => {
    if (layout === 'reihe') return [(SIZE * (i + 1)) / (count + 1), c];
    if (layout === 'stapel') {
      const step = box * 0.4;
      return [c - (step * (count - 1)) / 2 + step * i, c + (step * (count - 1)) / 2 - step * i];
    }
    if (count === 1) return [c, c];
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
    return [c + Math.cos(angle) * box * 0.75, c + Math.sin(angle) * box * 0.75];
  });
}

function download(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  // Safari on iPad starts reading the blob late; an early revoke cancels the download
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}

@Component({
  selector: 'app-collage',
  template: `
    <h1 tabindex="-1">{{ store.t(c.title) }}</h1>
    @if (missing().length > 0) {
      <p>{{ store.t(c.locked) }}</p>
      <ul>
        @for (p of missing(); track p.id) {
          <li>
            <a class="link" [href]="'#/ort/' + p.id">{{ p.name }}</a>
          </li>
        }
      </ul>
    } @else {
      @let col = collage();
      <p>{{ store.t(c.intro) }}</p>
      <div class="collage-grid">
        <form (submit)="$event.preventDefault()">
          <fieldset>
            <legend>{{ store.t(c.items) }}</legend>
            @for (item of items; track item.id) {
              <label class="choice">
                <input
                  type="checkbox"
                  [checked]="col.items.includes(item.id)"
                  [attr.aria-describedby]="
                    col.items.length === 1 && col.items.includes(item.id) ? 'last-item' : null
                  "
                  (change)="toggle(item.id, $event)"
                />
                {{ item.name }}
              </label>
            }
            <p class="hint" id="last-item">{{ store.t(c.lastItem) }}</p>
          </fieldset>
          <div class="field">
            <label for="collage-layout">{{ store.t(c.layout) }}</label>
            <select
              id="collage-layout"
              #layoutSelect
              (change)="set({ layout: pick(layouts, layoutSelect.value) })"
            >
              @for (l of layouts; track l) {
                <option [value]="l" [selected]="col.layout === l">{{ store.t(c[l]) }}</option>
              }
            </select>
          </div>
          <div class="field">
            <label for="collage-size">{{ store.t(c.size) }}: {{ col.size }}</label>
            <input
              id="collage-size"
              #sizeInput
              type="range"
              min="60"
              max="100"
              step="10"
              [value]="col.size"
              (input)="set({ size: +sizeInput.value })"
            />
          </div>
          <div class="field">
            <label for="collage-mood">{{ store.t(c.mood) }}</label>
            <select id="collage-mood" #moodSelect (change)="set({ mood: pick(moods, moodSelect.value) })">
              @for (m of moods; track m) {
                <option [value]="m" [selected]="col.mood === m">{{ store.t(c[m]) }}</option>
              }
            </select>
          </div>
        </form>
        <div>
          <h2>{{ store.t(c.preview) }}</h2>
          <svg
            #preview
            class="preview"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            [attr.viewBox]="'0 0 ' + size + ' ' + size"
            [attr.aria-label]="alt()"
          >
            <rect [attr.width]="size" [attr.height]="size" [attr.fill]="palette().bg" />
            @for (s of shapes(); track s.id) {
              <g [attr.transform]="'translate(' + s.x + ' ' + s.y + ')'">
                <rect
                  [attr.width]="s.box"
                  [attr.height]="s.box"
                  rx="16"
                  [attr.fill]="palette().card"
                  [attr.stroke]="palette().fg"
                  stroke-width="4"
                />
                <g
                  [attr.transform]="
                    'translate(' + s.box * 0.15 + ' ' + s.box * 0.15 + ') scale(' + s.scale + ')'
                  "
                >
                  @for (d of s.paths; track $index) {
                    <path [attr.d]="d" [attr.fill]="palette().fg" />
                  }
                  @for (d of s.accent; track $index) {
                    <path [attr.d]="d" [attr.fill]="palette().accent" />
                  }
                </g>
              </g>
            }
          </svg>
          <div class="actions">
            <button type="button" (click)="png()">{{ store.t(c.png) }}</button>
            <button type="button" class="secondary" (click)="json()">{{ store.t(c.json) }}</button>
          </div>
          <p class="status error" role="status">{{ failed() ? store.t(c.error) : '' }}</p>
        </div>
      </div>
    }
  `,
})
export class CollageScreen {
  protected readonly store = inject(Store);
  protected readonly c = ui.collage;
  protected readonly items = items;
  protected readonly layouts = LAYOUTS;
  protected readonly moods = MOODS;
  protected readonly size = SIZE;
  protected readonly failed = signal(false);
  private readonly preview = viewChild<ElementRef<SVGSVGElement>>('preview');
  protected readonly collage = computed(() => this.store.state().collage);
  protected readonly missing = computed(() =>
    places.filter((p) => !this.store.state().items.includes(p.item))
  );
  protected readonly palette = computed(() => PALETTES[this.collage().mood]);
  protected readonly alt = computed(() => {
    const col = this.collage();
    return altText((t) => this.store.t(t), col.items, col.layout, col.mood);
  });
  protected readonly shapes = computed(() => {
    const col = this.collage();
    const box = { reihe: 150, kreis: 180, stapel: 200 }[col.layout] * (col.size / 100);
    const at = positions(col.items.length, col.layout, box);
    return col.items.map((id, i) => {
      const p = pictograms[items.find((item) => item.id === id)?.pictogram ?? 'elbwelle'];
      return { id, box, scale: (box * 0.7) / 64, x: at[i][0] - box / 2, y: at[i][1] - box / 2, ...p };
    });
  });

  protected pick<T extends string>(options: readonly T[], value: string): T {
    return options.find((o) => o === value) ?? options[0];
  }

  protected set(change: Partial<Collage>) {
    this.store.update((s) => ({ ...s, collage: { ...s.collage, ...change } }));
  }

  protected toggle(id: ItemId, event: Event) {
    const items = toggleItem(this.collage().items, id);
    // the browser already unchecked the last box; restore it to match the kept selection
    (event.target as HTMLInputElement).checked = items.includes(id);
    this.set({ items });
  }

  protected async png() {
    const svg = this.preview()?.nativeElement;
    const blob = svg == null ? null : await rasterize(svg).catch(() => null);
    this.failed.set(blob == null);
    if (blob != null) download(blob, 'sachsen-quest-bildbeitrag.png');
  }

  protected json() {
    const meta = metadata(this.collage().items, crypto.randomUUID(), new Date());
    download(
      new Blob([JSON.stringify(meta, null, 2)], { type: 'application/json' }),
      'sachsen-quest-bildbeitrag.json'
    );
  }
}

async function rasterize(svg: SVGSVGElement): Promise<Blob | null> {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute('width', String(EXPORT_SIZE));
  copy.setAttribute('height', String(EXPORT_SIZE));
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = EXPORT_SIZE;
  canvas.height = EXPORT_SIZE;
  canvas.getContext('2d')?.drawImage(image, 0, 0, EXPORT_SIZE, EXPORT_SIZE);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
