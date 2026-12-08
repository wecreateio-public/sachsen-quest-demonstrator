import { TestBed } from '@angular/core/testing';

import { InfoScreen } from './info';

it('hides the repository link while the repository URL is empty', async () => {
  const f = TestBed.createComponent(InfoScreen);
  f.componentRef.setInput('repo', '');
  await f.whenStable();
  expect(f.nativeElement.querySelector('a.link')).toBeNull();
  f.componentRef.setInput('repo', 'https://example.org/repo');
  await f.whenStable();
  expect(f.nativeElement.querySelector('a.link').getAttribute('href')).toBe('https://example.org/repo');
});
