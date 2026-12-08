import { TestBed, type ComponentFixture } from '@angular/core/testing';

import { places } from '../content/content';
import { Store } from '../state';
import { expectNoA11yViolations } from '../testing/a11y';
import { Memory } from './memory-game';

// card positions (1-based) of the 6 pairs in the fixed deal
const PAIRS = [
  [1, 8],
  [2, 10],
  [3, 7],
  [4, 11],
  [5, 12],
  [6, 9],
];

beforeEach(() => localStorage.clear());

it('names cards by state and announces a found pair without moving focus', async () => {
  const f = await render();
  expect(card(f, 3).getAttribute('aria-label')).toBe('Karte 3, verdeckt');
  await activate(f, 3);
  expect(card(f, 3).getAttribute('aria-label')).toBe('Karte 3: Schwibbogen');
  await activate(f, 7);
  expect(card(f, 3).getAttribute('aria-label')).toBe('Karte 3: Schwibbogen, gefunden');
  expect(card(f, 3).getAttribute('aria-disabled')).toBe('true');
  expect(status(f)).toContain('Paar gefunden');
  expect(document.activeElement).toBe(card(f, 7));
  await expectNoA11yViolations(f);
});

it('keeps a mismatch visible until the next activation', async () => {
  const f = await render();
  await activate(f, 1);
  await activate(f, 2);
  expect(status(f)).toContain('Kein Paar');
  expect([card(f, 1), card(f, 2)].map((c) => c.dataset['state'])).toEqual(['open', 'open']);
  await activate(f, 5);
  expect([1, 2, 5].map((n) => card(f, n).dataset['state'])).toEqual(['hidden', 'hidden', 'open']);
});

it('switches a shown result to Einfache Sprache at once', async () => {
  const f = await render();
  await activate(f, 1);
  await activate(f, 2);
  TestBed.inject(Store).update((s) => ({ ...s, settings: { ...s.settings, simple: true } }));
  await f.whenStable();
  expect(status(f)).toBe('Kein Paar. Wählt die nächste Karte.');
});

it('moves focus by card and by row with arrow keys, Home and End', async () => {
  const style = document.head.appendChild(document.createElement('style'));
  style.textContent = '.cards { display: grid; grid-template-columns: repeat(3, 1fr); list-style: none; }';
  const f = await render();
  card(f, 1).focus();
  for (const [key, n] of [
    ['ArrowRight', 2],
    ['ArrowDown', 5],
    ['ArrowLeft', 4],
    ['ArrowUp', 1],
    ['ArrowUp', 1],
    ['End', 12],
    ['ArrowRight', 12],
    ['Home', 1],
  ] as const) {
    document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    expect(document.activeElement, key).toBe(card(f, n));
  }
  style.remove();
});

it('completes the place after the sixth pair', async () => {
  const f = await render();
  for (const [a, b] of PAIRS) {
    await activate(f, a);
    await activate(f, b);
  }
  const store = TestBed.inject(Store);
  expect(store.state().places.fichtelberg).toEqual({ status: 'erledigt', attempts: 6, hints: 0 });
  expect(store.state().items).toEqual(['schwibbogen']);
  expect(status(f)).toContain('Alle sechs Paare gefunden');
});

async function render() {
  const f = TestBed.createComponent(Memory);
  f.componentRef.setInput('place', places[0]);
  await f.whenStable();
  return f;
}

function card(f: ComponentFixture<Memory>, n: number): HTMLButtonElement {
  return f.nativeElement.querySelectorAll('.card')[n - 1];
}

async function activate(f: ComponentFixture<Memory>, n: number) {
  card(f, n).focus();
  card(f, n).click();
  await f.whenStable();
}

function status(f: ComponentFixture<Memory>): string {
  return f.nativeElement.querySelector('[role="status"]').textContent;
}
