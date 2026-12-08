import { readFile } from 'node:fs/promises';

import { expect, test } from '@playwright/test';

import { expectNoA11yViolations } from './a11y';
import { ALL_ITEMS, allDone, open, uniqueGroup } from './app';

test('collage stays locked until all items are owned @smoke', async ({ page }) => {
  await open(page, '#/bildbeitrag', { group: uniqueGroup(), items: ['schwibbogen', 'ziegelbogen'] });
  await expect(page.getByRole('main').getByRole('link', { name: 'Meißen an der Elbe' })).toBeVisible();
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  await expectNoA11yViolations(page);
});

test('collage editor exports PNG and metadata without group name @smoke', async ({ page }) => {
  const group = uniqueGroup();
  await open(page, '#/bildbeitrag', { group, items: ALL_ITEMS, places: allDone });
  await page.getByLabel('Anordnung', { exact: true }).selectOption('kreis');
  await page.getByLabel('Farbstimmung', { exact: true }).selectOption('abend');
  await expect(page.getByRole('img', { name: /^Collage/ })).toHaveAttribute(
    'aria-label',
    'Collage aus Schwibbogen, Ziegelbogen, Elbwelle. Anordnung: Kreis. Farbstimmung: Abend.'
  );
  await expectNoA11yViolations(page);

  const [png] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Bild herunterladen (PNG)' }).click(),
  ]);
  const image = await readFile(await png.path());
  // PNG stores width and height as big-endian 32-bit values in the IHDR chunk at bytes 16 and 20
  expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([2048, 2048]);
  expect(image.includes(group)).toBe(false);

  const [json] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Daten herunterladen (JSON)' }).click(),
  ]);
  const text = await readFile(await json.path(), 'utf8');
  expect(Object.keys(JSON.parse(text)).sort()).toEqual(['createdAt', 'id', 'items', 'kind']);
  expect(JSON.parse(text)).toMatchObject({ kind: 'item-collage', items: ALL_ITEMS });
  expect(text).not.toContain(group);
});
