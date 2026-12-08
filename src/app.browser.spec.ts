import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { App } from './app';
import { expectNoA11yViolations } from './testing/a11y';

@Component({ selector: 'app-unnamed-button', template: '<button></button>' })
class UnnamedButton {}

beforeEach(() => {
  localStorage.clear();
  location.hash = '';
});

it('runs in a real browser', () => {
  expect(navigator.userAgent).not.toContain('jsdom');
});

it('renders the shell with skip link first and passes axe', async () => {
  const f = TestBed.createComponent(App);
  await f.whenStable();
  const focusable = f.nativeElement.querySelector('a, button, input') as HTMLElement;
  expect(focusable.textContent?.trim()).toBe('Zum Inhalt springen');
  expect(f.nativeElement.querySelector('h1').textContent).toBe('Willkommen');
  await expectNoA11yViolations(f);
});

it('reports a button without an accessible name', async () => {
  const f = TestBed.createComponent(UnnamedButton);
  f.detectChanges();
  await expect(expectNoA11yViolations(f)).rejects.toThrow(/button-name/);
});
