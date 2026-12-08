import { expect, test } from '@playwright/test';

import { expectNoA11yViolations } from './a11y';
import { open, uniqueGroup } from './app';

test('memory cards keep one height when a name wraps @smoke', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, '#/ort/fichtelberg', { group: uniqueGroup() });
  const cards = page.locator('.card');
  // offsetHeight ignores the scale transform of an open card
  const height = (el: Element) => (el as HTMLElement).offsetHeight;
  const heights = () => cards.evaluateAll((els) => els.map((el) => (el as HTMLElement).offsetHeight));
  const before = await heights();
  expect(new Set(before).size).toBe(1);
  await cards.nth(2).click();
  await cards.nth(6).click();
  const name = cards.nth(2).locator(':scope > span').first();
  expect(await name.evaluate(height), 'Schwibbogen takes two lines').toBeGreaterThan(30);
  expect(await heights()).toEqual(before);
});

test('estimate states @smoke', async ({ page }) => {
  await open(page, '#/ort/goeltzschtal', { group: uniqueGroup() });
  await expectNoA11yViolations(page);
  const field = page.getByLabel('Eure Schätzung in Millionen');
  await field.fill('20');
  await page.getByRole('button', { name: 'Prüfen' }).click();
  await expect(page.getByRole('status')).toHaveText('20 Millionen: Nah dran. Versucht es noch einmal.');
  await page.getByRole('button', { name: 'Tipp zeigen' }).click();
  await expectNoA11yViolations(page);
  await field.fill('27');
  await page.getByRole('button', { name: 'Prüfen' }).click();
  await expect(page.getByRole('region', { name: 'Geschafft!' })).toContainText('Ziegelbogen');
  await expectNoA11yViolations(page);
});

test('dilemma states @smoke', async ({ page }) => {
  await open(page, '#/ort/meissen', { group: uniqueGroup() });
  await expect(page.getByText('Beispiel: Diese Situation ist ausgedacht.')).toBeVisible();
  await expectNoA11yViolations(page);
  const next = page.getByRole('button', { name: 'Weiter' });
  await next.click();
  await expect(page.getByRole('heading', { name: 'Möglichkeit 1: hohe Schutzmauer' })).toBeFocused();
  await expectNoA11yViolations(page);
  await next.click();
  await next.click();
  await next.click();
  await page.getByLabel('Möglichkeit 3: Flächen am Fluss freihalten').check();
  await next.click();
  await page.getByLabel('mit Mehrheit').check();
  await page.getByRole('button', { name: 'Folge anzeigen' }).click();
  await expect(page.getByRole('status')).toHaveText('Es gibt keine falsche Antwort.');
  await expect(page.getByText('Die Stadt hält Flächen am Fluss frei.', { exact: false })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Geschafft!' })).toContainText('Elbwelle');
  await expectNoA11yViolations(page);
});
