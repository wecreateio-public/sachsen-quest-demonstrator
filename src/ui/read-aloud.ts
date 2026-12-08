import { Component, inject, input } from '@angular/core';

import { ui } from '../content/content';
import { Speech } from '../speech';
import { Store } from '../state';

/** Speaks `text` with the device's German voice; hidden while read aloud is off or no such voice exists. */
@Component({
  selector: 'app-read',
  template: `
    @if (store.state().settings.readAloud && speech.voice() != null) {
      <button
        type="button"
        class="secondary read"
        (click)="speech.speak(text(), store.state().settings.tempo)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z" />
        </svg>
        {{ store.t(ui.shell.readAloud) }}
      </button>
    }
  `,
})
export class ReadAloud {
  protected readonly store = inject(Store);
  protected readonly speech = inject(Speech);
  protected readonly ui = ui;
  readonly text = input.required<string>();
}
