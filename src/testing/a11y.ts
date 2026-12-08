import type { ComponentFixture } from '@angular/core/testing';
import axe from 'axe-core';

export async function expectNoA11yViolations(fixture: ComponentFixture<unknown>) {
  const { violations } = await axe.run(fixture.nativeElement as HTMLElement, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
  });
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
}
