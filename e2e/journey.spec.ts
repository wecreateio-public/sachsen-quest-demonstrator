import { expect, test } from '@playwright/test';

import { expectNoA11yViolations } from './a11y';
import { open, stored, tabTo, uniqueGroup } from './app';

// card positions (1-based) of the 6 pairs in the fixed deal
const PAIRS = [
  [1, 8],
  [2, 10],
  [3, 7],
  [4, 11],
  [5, 12],
  [6, 9],
];

test('keyboard journey from start through Memory to the item @smoke', async ({ page }) => {
  const group = uniqueGroup();
  await open(page, '#/');
  await expect(page.getByRole('heading', { level: 1, name: 'Willkommen' })).toBeVisible();
  await expect(page.getByText('Bitte keine echten Namen verwenden.')).toBeVisible();
  await expectNoA11yViolations(page);

  const field = page.getByLabel('Gruppenname');
  await tabTo(page, field);
  await page.keyboard.press('Enter');
  await expect(page.getByText('Der Gruppenname muss 1 bis 30 Zeichen lang sein.')).toBeVisible();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  expect(await stored(page)).toBeNull();
  await expectNoA11yViolations(page);

  await page.keyboard.type(group);
  await page.keyboard.press('Enter');
  const mapHeading = page.getByRole('heading', { level: 1, name: 'Karte' });
  await expect(mapHeading).toBeFocused();
  await expect(page).toHaveTitle('Karte - Sachsen-Quest');
  await expect(page.getByRole('banner')).toContainText(`Gruppe: ${group}`);
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Einstellungen' })).toHaveAttribute(
    'href',
    '#/einstellungen'
  );
  await expect(page.getByText('0 von 3 Orten erledigt')).toBeVisible();
  await expect(page.getByRole('img', { name: /^Umriss von Sachsen/ })).toBeVisible();
  await expect(page.locator('svg.map g.marker[aria-hidden="true"]')).toHaveCount(3);
  await expectNoA11yViolations(page);

  await tabTo(page, page.getByRole('link', { name: /Fichtelberg/ }));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1, name: 'Fichtelberg (Erzgebirge)' })).toBeFocused();
  await expect(page).toHaveTitle('Fichtelberg (Erzgebirge) - Sachsen-Quest');
  await expectNoA11yViolations(page);

  const card = (n: number) => page.locator('.card').nth(n - 1);
  await tabTo(page, card(1));
  let at = 1;
  const activate = async (n: number) => {
    while (at !== n) {
      await page.keyboard.press(at < n ? 'Tab' : 'Shift+Tab');
      at += at < n ? 1 : -1;
    }
    await expect(card(n)).toBeFocused();
    await page.keyboard.press(n % 2 === 0 ? 'Space' : 'Enter');
  };
  await activate(1);
  await activate(2);
  await expect(page.getByRole('status')).toContainText('Kein Paar');
  await expectNoA11yViolations(page);
  for (const [a, b] of PAIRS) {
    await activate(a);
    await activate(b);
  }
  await expect(page.getByRole('status')).toContainText('Alle sechs Paare gefunden!');
  const panel = page.getByRole('region', { name: 'Geschafft!' });
  await expect(panel.getByText('Schwibbogen', { exact: true })).toBeVisible();
  await expectNoA11yViolations(page);

  await page.reload();
  await page.goto('/#/karte');
  await expect(page.getByText('1 von 3 Orten erledigt')).toBeVisible();
  await expect(page.getByRole('link', { name: /Fichtelberg/ })).toContainText('erledigt');
  await expectNoA11yViolations(page);
});

test('list opens a place and unknown hashes fall back @smoke', async ({ page }) => {
  await open(page, '#/karte', { group: uniqueGroup() });
  await page.getByRole('link', { name: /Meißen/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Meißen an der Elbe' })).toBeFocused();
  await page.goto('/#/unbekannt');
  await expect(page.getByRole('heading', { level: 1, name: 'Karte' })).toBeVisible();
  await expectNoA11yViolations(page);
});

test('corrupt storage starts at the start screen @smoke', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('sqd:v1', '{kaputt'));
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Willkommen' })).toBeVisible();
  await expectNoA11yViolations(page);
});
