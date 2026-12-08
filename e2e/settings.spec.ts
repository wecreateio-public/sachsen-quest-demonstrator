import { expect, test } from '@playwright/test';

import { expectNoA11yViolations } from './a11y';
import { open, stored, uniqueGroup } from './app';

test('font scale and contrast apply at once and persist @smoke', async ({ page }) => {
  await open(page, '#/einstellungen', { group: uniqueGroup() });
  await expectNoA11yViolations(page);
  await page.getByLabel('150 %').check();
  await page.getByLabel('hoch').check();
  await page.reload();
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-contrast', 'hoch');
  await expect(root).toHaveAttribute('style', /font-size: 150%/);
  await expect(page.getByLabel('150 %')).toBeChecked();
});

test('high contrast at font scale 150 with a long group name @smoke', async ({ page }) => {
  const group = uniqueGroup('Die Wanderfalken der Klasse').padEnd(30, 'x').slice(0, 30);
  await open(page, '#/einstellungen', { group, settings: { contrast: 'hoch', fontScale: 150 } });
  await expect(page.getByRole('banner')).toContainText(group);
  await expectNoA11yViolations(page);
});

test('prefers-contrast more selects hoch while nothing is stored @smoke', async ({ page }) => {
  await page.emulateMedia({ contrast: 'more' });
  await open(page, '#/einstellungen');
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'hoch');
  await expect(page.getByLabel('hoch')).toBeChecked();
  expect(await stored(page)).toBeNull();
});

test('read aloud stays hidden with network voices only @smoke', async ({ page }) => {
  await page.addInitScript(() => {
    const network = [{ lang: 'de-DE', localService: false, name: 'Netz', default: true, voiceURI: 'netz' }];
    speechSynthesis.getVoices = () => network as unknown as SpeechSynthesisVoice[];
  });
  await open(page, '#/einstellungen', { group: uniqueGroup() });
  await page.getByLabel('Vorlesen-Knöpfe anzeigen').check();
  await expect(
    page.getByText('Vorlesen ist auf diesem Gerät nicht verfügbar', { exact: false })
  ).toBeVisible();
  await page.getByRole('link', { name: 'Karte' }).click();
  await expect(page.getByRole('button', { name: 'Vorlesen' })).toHaveCount(0);
});

test('delete all removes the stored state and returns to start @smoke', async ({ page }) => {
  await open(page, '#/einstellungen', { group: uniqueGroup() });
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Alles löschen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Willkommen' })).toBeFocused();
  expect(await stored(page)).toBeNull();
  await expectNoA11yViolations(page);
});
