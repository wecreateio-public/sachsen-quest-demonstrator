import { Component, inject, signal } from '@angular/core';

import { groupSuggestions, ui } from '../content/content';
import { Nav } from '../nav';
import { groupName, Store } from '../state';
import { ReadAloud } from '../ui/read-aloud';

@Component({
  selector: 'app-start',
  imports: [ReadAloud],
  template: `
    <h1 tabindex="-1">{{ store.t(c.title) }}</h1>
    <div class="text-block">
      <p>{{ store.t(c.intro) }}</p>
      <app-read [text]="store.t(c.intro)" />
    </div>
    <h2>{{ store.t(c.groupHeading) }}</h2>
    <p id="suggest-label">{{ store.t(c.suggestions) }}</p>
    <div class="actions" role="group" aria-labelledby="suggest-label">
      <button type="button" class="secondary" (click)="suggest('tiere')">
        {{ store.t(c.suggestionTiere) }}
      </button>
      <button type="button" class="secondary" (click)="suggest('farben')">
        {{ store.t(c.suggestionFarben) }}
      </button>
      <button type="button" class="secondary" (click)="suggest('dinge')">
        {{ store.t(c.suggestionDinge) }}
      </button>
    </div>
    <form (submit)="save($event)" novalidate>
      <p>{{ store.t(c.own) }}</p>
      <div class="field">
        <label for="group-name">{{ store.t(c.field) }}</label>
        <p class="hint" id="group-hint">{{ store.t(c.hint) }}</p>
        <input
          id="group-name"
          type="text"
          autocomplete="off"
          #field
          [value]="draft()"
          (input)="draft.set(field.value)"
          [attr.aria-invalid]="error() ? 'true' : null"
          [attr.aria-describedby]="error() ? 'group-hint group-error' : 'group-hint'"
        />
        <p class="error" id="group-error" role="status">{{ error() ? store.t(c.error) : '' }}</p>
      </div>
      <button type="submit">{{ store.t(c.save) }}</button>
    </form>
  `,
})
export class Start {
  protected readonly store = inject(Store);
  private readonly nav = inject(Nav);
  protected readonly c = ui.start;
  protected readonly draft = signal('');
  protected readonly error = signal(false);

  protected suggest(set: keyof typeof groupSuggestions) {
    const names = groupSuggestions[set];
    this.choose(names[Math.floor(Math.random() * names.length)]);
  }

  protected save(event: Event) {
    event.preventDefault();
    const name = groupName(this.draft());
    this.error.set(name == null);
    if (name != null) this.choose(name);
  }

  private choose(group: string) {
    this.store.update((s) => ({ ...s, group }));
    this.nav.go('#/karte');
  }
}
