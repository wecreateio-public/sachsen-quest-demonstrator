import { TestBed } from '@angular/core/testing';

import { Store } from '../state';
import { expectNoA11yViolations } from '../testing/a11y';
import { CollageScreen } from './collage-screen';

beforeEach(() => localStorage.clear());

it('lists the open place while items are missing', async () => {
  TestBed.inject(Store).update((s) => ({ ...s, items: ['schwibbogen', 'ziegelbogen'] }));
  const f = TestBed.createComponent(CollageScreen);
  await f.whenStable();
  const links = [...f.nativeElement.querySelectorAll('main a, a')].map((a) => a.getAttribute('href'));
  expect(links).toEqual(['#/ort/meissen']);
  expect(f.nativeElement.querySelector('input[type="checkbox"]')).toBeNull();
});

it('offers the editor with all items and keeps the last item selected', async () => {
  TestBed.inject(Store).update((s) => ({ ...s, items: ['schwibbogen', 'ziegelbogen', 'elbwelle'] }));
  const f = TestBed.createComponent(CollageScreen);
  await f.whenStable();
  const boxes = [...f.nativeElement.querySelectorAll('input[type="checkbox"]')] as HTMLInputElement[];
  for (const box of boxes) {
    box.click();
    await f.whenStable();
  }
  expect(boxes.map((b) => b.checked)).toEqual([false, false, true]);
  expect(f.nativeElement.querySelector('svg[role="img"]').getAttribute('aria-label')).toBe(
    'Collage aus Elbwelle. Anordnung: Reihe. Farbstimmung: Tag.'
  );
  await expectNoA11yViolations(f);
});
