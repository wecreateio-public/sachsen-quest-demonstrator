import { afterNextRender, Component, effect, inject, Injector } from '@angular/core';

import { APP_NAME, fill, ui } from './content/content';
import { Nav } from './nav';
import { CollageScreen } from './screens/collage-screen';
import { InfoScreen } from './screens/info';
import { MapScreen } from './screens/map';
import { PlaceScreen } from './screens/place';
import { SettingsScreen } from './screens/settings';
import { Start } from './screens/start';
import { Speech } from './speech';
import { Store } from './state';

@Component({
  selector: 'app-root',
  imports: [CollageScreen, InfoScreen, MapScreen, PlaceScreen, SettingsScreen, Start],
  template: `
    @let r = nav.route();
    @let group = store.state().group;
    <a class="skip" href="#main" (click)="skip($event)">{{ store.t(c.skip) }}</a>
    <header class="bar">
      <div class="wrap bar-inner">
        <a class="brand" href="#/">{{ appName }}</a>
        @if (group != null) {
          <p class="group">{{ fill(store.t(c.group), { name: group }) }}</p>
        }
        <nav [attr.aria-label]="store.t(c.nav)">
          <ul>
            <li>
              <a href="#/karte" [attr.aria-current]="r.screen === 'karte' ? 'page' : null">{{
                store.t(c.map)
              }}</a>
            </li>
            <li>
              <a href="#/einstellungen" [attr.aria-current]="r.screen === 'einstellungen' ? 'page' : null">{{
                store.t(c.settings)
              }}</a>
            </li>
            <li>
              <a href="#/info" [attr.aria-current]="r.screen === 'info' ? 'page' : null">{{
                store.t(c.info)
              }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
    <main id="main" class="wrap" tabindex="-1">
      @switch (r.screen) {
        @case ('start') {
          <app-start />
        }
        @case ('karte') {
          <app-map />
        }
        @case ('ort') {
          @if (r.screen === 'ort') {
            <app-place [id]="r.place" />
          }
        }
        @case ('bildbeitrag') {
          <app-collage />
        }
        @case ('einstellungen') {
          <app-settings />
        }
        @case ('info') {
          <app-info />
        }
      }
    </main>
    <footer>
      <div class="wrap">
        <p>{{ store.t(c.footer) }}</p>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly store = inject(Store);
  protected readonly nav = inject(Nav);
  private readonly speech = inject(Speech);
  private readonly injector = inject(Injector);
  protected readonly c = ui.shell;
  protected readonly appName = APP_NAME;
  protected readonly fill = fill;

  constructor() {
    let first = true;
    effect(() => {
      this.nav.route();
      this.speech.stop();
      afterNextRender(
        () => {
          const h1 = document.querySelector<HTMLElement>('main h1');
          document.title = h1 == null ? APP_NAME : `${h1.textContent?.trim()} - ${APP_NAME}`;
          // the first render keeps the browser's focus start, so the skip link stays the first stop
          if (!first) h1?.focus();
          first = false;
        },
        { injector: this.injector }
      );
    });
    effect(() => {
      const s = this.store.state().settings;
      const root = document.documentElement;
      root.dataset['contrast'] = s.contrast;
      root.dataset['motion'] = s.tempo === 'ruhig' ? 'off' : 'on';
      root.style.fontSize = `${s.fontScale}%`;
    });
  }

  protected skip(event: Event) {
    event.preventDefault();
    document.querySelector<HTMLElement>('main h1')?.focus();
  }
}
