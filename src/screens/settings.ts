import { Component, inject } from '@angular/core';

import { ui } from '../content/content';
import { Nav } from '../nav';
import { Speech } from '../speech';
import { CONTRASTS, FONT_SCALES, type Settings, Store, TEMPOS } from '../state';

@Component({
  selector: 'app-settings',
  template: `
    @let s = store.state().settings;
    <h1 tabindex="-1">{{ store.t(c.title) }}</h1>
    <p>{{ store.t(c.intro) }}</p>
    <fieldset>
      <legend>{{ store.t(c.readAloud) }}</legend>
      <label class="choice">
        <input type="checkbox" [checked]="s.readAloud" (change)="set({ readAloud: !s.readAloud })" />
        {{ store.t(c.readAloudOn) }}
      </label>
      @if (speech.voice() == null) {
        <p class="hint">{{ store.t(c.noVoice) }}</p>
      }
    </fieldset>
    <fieldset>
      <legend>{{ store.t(c.tempo) }}</legend>
      @for (o of tempos; track o) {
        <label class="choice">
          <input type="radio" name="tempo" [checked]="s.tempo === o" (change)="set({ tempo: o })" />
          {{ store.t(c[o]) }}
        </label>
      }
    </fieldset>
    <fieldset>
      <legend>{{ store.t(c.contrast) }}</legend>
      @for (o of contrasts; track o) {
        <label class="choice">
          <input type="radio" name="contrast" [checked]="s.contrast === o" (change)="set({ contrast: o })" />
          {{ store.t(c[o]) }}
        </label>
      }
    </fieldset>
    <fieldset>
      <legend>{{ store.t(c.fontScale) }}</legend>
      @for (o of fontScales; track o) {
        <label class="choice">
          <input
            type="radio"
            name="font-scale"
            [checked]="s.fontScale === o"
            (change)="set({ fontScale: o })"
          />
          {{ o }} %
        </label>
      }
    </fieldset>
    <fieldset>
      <legend>{{ store.t(c.simple) }}</legend>
      <label class="choice">
        <input type="checkbox" [checked]="s.simple" (change)="set({ simple: !s.simple })" />
        {{ store.t(c.simpleOn) }}
      </label>
    </fieldset>
    <h2>{{ store.t(c.deleteHeading) }}</h2>
    <p>{{ store.t(c.deleteText) }}</p>
    <button type="button" class="danger" (click)="deleteAll()">{{ store.t(c.delete) }}</button>
  `,
})
export class SettingsScreen {
  protected readonly store = inject(Store);
  protected readonly speech = inject(Speech);
  private readonly nav = inject(Nav);
  protected readonly c = ui.settings;
  protected readonly tempos = TEMPOS;
  protected readonly contrasts = CONTRASTS;
  protected readonly fontScales = FONT_SCALES;

  protected set(change: Partial<Settings>) {
    this.store.update((s) => ({ ...s, settings: { ...s.settings, ...change } }));
  }

  protected deleteAll() {
    if (!confirm(this.store.t(this.c.confirm))) return;
    this.store.reset();
    this.nav.go('#/');
  }
}
