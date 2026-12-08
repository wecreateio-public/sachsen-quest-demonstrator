import { TestBed, type ComponentFixture } from '@angular/core/testing';

import { places } from '../content/content';
import { Store } from '../state';
import { expectNoA11yViolations } from '../testing/a11y';
import { Dilemma } from './dilemma';

beforeEach(() => localStorage.clear());

it('leads through all steps to the consequence of the chosen option', async () => {
  const f = TestBed.createComponent(Dilemma);
  f.componentRef.setInput('place', places[2]);
  await f.whenStable();
  expect(text(f)).toContain('Beispiel');
  for (let i = 0; i < 4; i++) await click(f, 'Weiter');
  await click(f, 'Weiter');
  expect(status(f)).toBe('Bitte wählt zuerst eine Antwort.');
  await choose(f, 1);
  await click(f, 'Weiter');
  expect(f.nativeElement.querySelector('legend').textContent).toContain('Wie habt ihr entschieden?');
  await choose(f, 0);
  await click(f, 'Folge anzeigen');
  expect(text(f)).toContain('Die Stadt kauft mobile Schutzwände.');
  expect(status(f)).toBe('Es gibt keine falsche Antwort.');
  expect(TestBed.inject(Store).state().places.meissen.status).toBe('erledigt');
  await expectNoA11yViolations(f);
});

const text = (f: ComponentFixture<Dilemma>): string => f.nativeElement.textContent;
const status = (f: ComponentFixture<Dilemma>): string =>
  f.nativeElement.querySelector('[role="status"]').textContent;

async function click(f: ComponentFixture<Dilemma>, label: string) {
  const buttons = [...f.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
  buttons.find((b) => b.textContent?.trim() === label)?.click();
  await f.whenStable();
}

async function choose(f: ComponentFixture<Dilemma>, index: number) {
  f.nativeElement.querySelectorAll('input[type="radio"]')[index].click();
  await f.whenStable();
}
