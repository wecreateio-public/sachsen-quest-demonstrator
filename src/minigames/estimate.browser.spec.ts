import { TestBed, type ComponentFixture } from '@angular/core/testing';

import { places } from '../content/content';
import { Store } from '../state';
import { expectNoA11yViolations } from '../testing/a11y';
import { Estimate } from './estimate-game';

beforeEach(() => localStorage.clear());

it('keeps number field and range in sync', async () => {
  const f = await render();
  const range = f.nativeElement.querySelector('input[type="range"]') as HTMLInputElement;
  range.value = '30';
  range.dispatchEvent(new Event('input'));
  await f.whenStable();
  expect(number(f).value).toBe('30');
});

it('gives band feedback per check and offers to resolve after 3 attempts', async () => {
  const f = await render();
  const shown = [];
  for (const v of ['40', '20', '10']) {
    await check(f, v);
    shown.push(status(f));
  }
  expect(shown).toEqual([
    '40 Millionen: Das ist zu hoch.',
    '20 Millionen: Nah dran. Versucht es noch einmal.',
    '10 Millionen: Das ist zu niedrig.',
  ]);
  await click(f, 'Auflösen');
  expect(status(f)).toContain('26 Millionen');
  expect(TestBed.inject(Store).state().places.goeltzschtal).toEqual({
    status: 'erledigt',
    attempts: 3,
    hints: 0,
  });
  await expectNoA11yViolations(f);
});

it('rejects invalid input without counting an attempt', async () => {
  const f = await render();
  await check(f, '2.5');
  expect(status(f)).toBe('Bitte gebt eine ganze Zahl von 1 bis 50 ein.');
  expect(number(f).getAttribute('aria-invalid')).toBe('true');
  expect(TestBed.inject(Store).state().places.goeltzschtal).toEqual({
    status: 'begonnen',
    attempts: 0,
    hints: 0,
  });
});

it('completes within 10 percent', async () => {
  const f = await render();
  await check(f, '24');
  expect(status(f)).toContain('Sehr nah dran');
  expect(TestBed.inject(Store).state().items).toEqual(['ziegelbogen']);
});

async function render() {
  const f = TestBed.createComponent(Estimate);
  f.componentRef.setInput('place', places[1]);
  await f.whenStable();
  return f;
}

function number(f: ComponentFixture<Estimate>): HTMLInputElement {
  return f.nativeElement.querySelector('input[type="number"]');
}

async function check(f: ComponentFixture<Estimate>, value: string) {
  number(f).value = value;
  number(f).dispatchEvent(new Event('input'));
  await click(f, 'Prüfen');
}

async function click(f: ComponentFixture<Estimate>, label: string) {
  const buttons = [...f.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
  buttons.find((b) => b.textContent?.trim() === label)?.click();
  await f.whenStable();
}

function status(f: ComponentFixture<Estimate>): string {
  return f.nativeElement.querySelector('[role="status"]').textContent.trim();
}
