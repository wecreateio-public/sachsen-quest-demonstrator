import { Component, DestroyRef, inject, input, signal } from '@angular/core';

import { fill, ui } from '../content/content';
import { CONTACT_EMAIL, HOSTING_NOTE, imprint, privacy, REPO_URL, statement } from '../content/legal';
import { Store } from '../state';
import { ReadAloud } from '../ui/read-aloud';

@Component({
  selector: 'app-info',
  imports: [ReadAloud],
  template: `
    <h1 tabindex="-1">{{ store.t(c.title) }}</h1>
    <h2>{{ store.t(c.aboutHeading) }}</h2>
    <div class="text-block">
      <p>{{ store.t(c.about) }}</p>
      <app-read [text]="store.t(c.about)" />
    </div>
    <h2>{{ store.t(c.fullHeading) }}</h2>
    <ul>
      @for (f of c.full; track $index) {
        <li>{{ store.t(f) }}</li>
      }
    </ul>
    <h2>{{ store.t(c.offlineHeading) }}</h2>
    <div class="text-block">
      <p>{{ store.t(c.install) }}</p>
      <app-read [text]="store.t(c.install)" />
    </div>
    <p class="ready" role="status">{{ store.t(offline() ? c.offlineReady : c.offlineNotReady) }}</p>
    <h2>{{ store.t(c.a11yHeading) }}</h2>
    <p>{{ store.t(c.a11yTarget) }}</p>
    <p>{{ fill(store.t(c.a11yStatus), { status: store.t(statement.status) }) }}</p>
    <p>{{ store.t(c.a11yLimits) }}</p>
    <ul>
      @for (l of statement.limits; track $index) {
        <li>{{ store.t(l) }}</li>
      }
    </ul>
    <p>{{ fill(store.t(c.a11yDate), { date: statement.date }) }}</p>
    @if (email) {
      <p>
        {{ fill(store.t(c.a11yFeedback), { email: '' }) }}<a [href]="'mailto:' + email">{{ email }}</a>
      </p>
    }
    <section class="legal" aria-labelledby="imprint-heading">
      <h2 id="imprint-heading">{{ store.t(c.imprintHeading) }}</h2>
      <address>
        {{ imprint.company }}<br />
        @for (line of imprint.address; track $index) {
          {{ line }}<br />
        }
      </address>
      <p>{{ imprint.managers }}</p>
      <p>{{ imprint.register }}</p>
      <p>{{ imprint.vat }}</p>
      @if (email) {
        <p>
          {{ imprint.contact }} <a [href]="'mailto:' + email">{{ email }}</a>
        </p>
      }
    </section>
    <section class="legal" aria-labelledby="privacy-heading">
      <h2 id="privacy-heading">{{ store.t(c.privacyHeading) }}</h2>
      <p>{{ privacy.controller }}</p>
      <p>{{ privacy.storage }}</p>
      <p>{{ privacy.transfer }}</p>
      <p>{{ hostingNote || privacy.hostingPending }}</p>
      <p>{{ privacy.deletion }}</p>
      <p>{{ privacy.rights }}</p>
    </section>
    <h2>{{ store.t(c.licenseHeading) }}</h2>
    <p>{{ store.t(c.license) }}</p>
    @if (repo()) {
      <p>
        <a class="link" [href]="repo()">{{ store.t(c.repo) }}</a>
      </p>
    }
  `,
})
export class InfoScreen {
  protected readonly store = inject(Store);
  protected readonly c = ui.info;
  protected readonly fill = fill;
  protected readonly statement = statement;
  protected readonly imprint = imprint;
  protected readonly privacy = privacy;
  protected readonly email = CONTACT_EMAIL;
  readonly repo = input(REPO_URL);
  protected readonly hostingNote = HOSTING_NOTE;
  protected readonly offline = signal(navigator.serviceWorker?.controller != null);

  constructor() {
    const update = () => this.offline.set(navigator.serviceWorker.controller != null);
    navigator.serviceWorker?.addEventListener('controllerchange', update);
    inject(DestroyRef).onDestroy(() =>
      navigator.serviceWorker?.removeEventListener('controllerchange', update)
    );
  }
}
