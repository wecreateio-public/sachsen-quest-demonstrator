import { expect, test } from '@playwright/test';

import { expectNoA11yViolations } from './a11y';
import { open, uniqueGroup } from './app';

test('info shows legal texts, statement and licenses @smoke', async ({ page }) => {
  await open(page, '#/info', { group: uniqueGroup() });
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { name: 'Impressum' })).toBeVisible();
  await expect(main.getByRole('region', { name: 'Impressum' })).toContainText('HRB 39487');
  await expect(main.getByRole('region', { name: 'Datenschutz' })).toContainText('sqd:v1');
  await expect(main.getByText('Ziel: WCAG 2.1 Stufe AA (EN 301 549).')).toBeVisible();
  await expect(main.getByText('Stand: teilweise konform.', { exact: false })).toBeVisible();
  await expect(main.getByText('Bekannte Einschränkungen:')).toBeVisible();
  await expect(main.getByText(/^Letzte Prüfung: /)).toBeVisible();
  await expect(main.getByText('EUPL-1.2', { exact: false })).toBeVisible();
  await expect(main.locator('a[href="mailto:bjoern.bloss@wecreate.world"]')).toHaveCount(2);
  await expect(main.getByRole('region', { name: 'Datenschutz' })).toContainText('Hetzner');
  await expect(main.getByRole('link', { name: 'Quellcode ansehen' })).toHaveAttribute(
    'href',
    'https://github.com/wecreateio-public/sachsen-quest-demonstrator'
  );
  await expectNoA11yViolations(page);
});
