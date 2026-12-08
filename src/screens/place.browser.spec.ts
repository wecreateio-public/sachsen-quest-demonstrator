import { TestBed } from '@angular/core/testing';

import { places } from '../content/content';
import { Store } from '../state';
import { PlaceScreen } from './place';

beforeEach(() => localStorage.clear());

it('shows intro and minigame feedback in Einfache Sprache', async () => {
  TestBed.inject(Store).update((s) => ({ ...s, settings: { ...s.settings, simple: true } }));
  const f = TestBed.createComponent(PlaceScreen);
  f.componentRef.setInput('id', 'goeltzschtal');
  await f.whenStable();
  expect(f.nativeElement.textContent).toContain(places[1].intro.simple);
  const number = f.nativeElement.querySelector('input[type="number"]') as HTMLInputElement;
  number.value = '20';
  number.dispatchEvent(new Event('input'));
  [...f.nativeElement.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Prüfen').click();
  await f.whenStable();
  expect(f.nativeElement.querySelector('[role="status"]').textContent.trim()).toBe(
    '20 Millionen: Nah dran. Versucht es noch mal.'
  );
});
