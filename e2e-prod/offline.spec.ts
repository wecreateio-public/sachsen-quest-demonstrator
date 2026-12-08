import { expect, test } from '@playwright/test';

test('plays offline after one online visit and never leaves its origin', async ({
  page,
  context,
  baseURL,
}) => {
  const foreign: string[] = [];
  context.on('request', (r) => {
    if (new URL(r.url()).origin !== new URL(baseURL ?? '').origin) foreign.push(r.url());
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Tiere' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Karte' })).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.goto('/#/info');
  await expect(page.getByText('Offline bereit', { exact: true })).toBeVisible();

  await context.setOffline(true);
  await page.reload();
  await page.goto('/#/karte');
  await expect(page.getByRole('img', { name: /^Umriss von Sachsen/ })).toBeVisible();
  await page.getByRole('link', { name: /Göltzschtalbrücke/ }).click();
  await page.getByLabel('Eure Schätzung in Millionen').fill('26');
  await page.getByRole('button', { name: 'Prüfen' }).click();
  await expect(page.getByRole('region', { name: 'Geschafft!' })).toContainText('Ziegelbogen');
  await page.goto('/#/bildbeitrag');
  await expect(page.getByRole('main').getByRole('link', { name: 'Fichtelberg (Erzgebirge)' })).toBeVisible();

  expect(foreign).toEqual([]);
});
