import { expect, test, type Page } from '@playwright/test';

import { expectNoA11yViolations } from './a11y';
import { ALL_ITEMS, allDone, open, uniqueGroup } from './app';

const group = uniqueGroup();
const screens: [string, string, object][] = [
  ['start', '#/', {}],
  ['karte', '#/karte', { group }],
  ['memory', '#/ort/fichtelberg', { group }],
  ['estimate', '#/ort/goeltzschtal', { group }],
  ['dilemma', '#/ort/meissen', { group }],
  ['collage locked', '#/bildbeitrag', { group }],
  ['collage editor', '#/bildbeitrag', { group, items: ALL_ITEMS, places: allDone }],
  ['settings', '#/einstellungen', { group }],
  ['info', '#/info', { group }],
];
const themes = [{ contrast: 'standard' }, { contrast: 'hoch' }, { fontScale: 150 }];
const TEXT_SPACING = `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
p { margin-bottom: 2em !important; }`;

for (const [name, hash, state] of screens) {
  test(`${name}: axe in both themes and at font scale 150 @smoke`, async ({ page }) => {
    for (const settings of themes) {
      await open(page, hash, { ...state, settings });
      await expectNoA11yViolations(page);
    }
  });

  test(`${name}: reflow, landscape and 44 px targets @smoke`, async ({ page }) => {
    for (const viewport of [
      { width: 320, height: 640 },
      { width: 640, height: 800 },
      { width: 1280, height: 800 },
      { width: 844, height: 390 },
    ]) {
      await page.setViewportSize(viewport);
      await open(page, hash, { ...state, settings: { fontScale: 150 } });
      expect(await overflow(page), `${viewport.width} px`).toBe(0);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, hash, state);
    expect(await smallTargets(page)).toEqual([]);
  });

  test(`${name}: focus never covered at 320 px and font scale 150 @smoke`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page, hash, { ...state, settings: { fontScale: 150 } });
    const stops = await page.evaluate(() => document.querySelectorAll('a, button, input, select').length);
    for (let i = 0; i < stops; i++) {
      await page.keyboard.press('Tab');
      const covered = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (el == null || el === document.body) return null;
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(
          r.left + r.width / 2,
          Math.min(r.top + r.height / 2, innerHeight - 1)
        );
        const inView = r.bottom > 0 && r.top < innerHeight;
        return inView &&
          hit != null &&
          (el.contains(hit) || hit.contains(el) || el.closest('label')?.contains(hit))
          ? null
          : el.outerHTML.slice(0, 80);
      });
      expect(covered).toBeNull();
    }
  });

  test(`${name}: WCAG text spacing keeps text and names @smoke`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, hash, state);
    await page.addStyleTag({ content: TEXT_SPACING });
    expect(await overflow(page)).toBe(0);
    const clipped = await page.evaluate(() =>
      [...document.querySelectorAll('body *')]
        .filter(
          (el) =>
            el instanceof HTMLElement &&
            !el.matches('.vh') &&
            el.checkVisibility() &&
            getComputedStyle(el).overflow !== 'visible'
        )
        .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
        .map((el) => el.outerHTML.slice(0, 80))
    );
    expect(clipped).toEqual([]);
    await expectNoA11yViolations(page);
  });
}

test('skip link moves keyboard focus to the screen heading with a visible ring @smoke', async ({ page }) => {
  await open(page, '#/karte', { group });
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  const h1 = page.getByRole('main').getByRole('heading', { level: 1 });
  await expect(h1).toBeFocused();
  expect(await h1.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('solid');
});

test('forced colors keep focus, pictograms and card states visible @smoke', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await open(page, '#/ort/fichtelberg', { group });
  const card = (n: number) => page.locator('.card').nth(n - 1);
  await card(3).click();
  await card(7).click();
  await card(1).click();
  await card(1).focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  const outline = await card(1).evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).toBe('solid');
  const [pictoFill, canvasText] = await page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = 'CanvasText';
    document.body.append(probe);
    const result = [
      getComputedStyle(document.querySelector('.picto path')!).fill,
      getComputedStyle(probe).color,
    ];
    probe.remove();
    return result;
  });
  expect(pictoFill).toBe(canvasText);
  const look = (n: number) =>
    card(n).evaluate((el) => `${getComputedStyle(el).borderStyle} ${el.textContent?.trim()}`);
  expect(await look(2)).toBe('dashed ?Karte 2');
  expect(await look(1)).toMatch(/^solid Berg/);
  expect(await look(3)).toMatch(/^double Schwibbogen gefunden/);
});

function overflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

function smallTargets(page: Page) {
  return page.evaluate(() => {
    const inline = (el: Element) => {
      const block = el.closest('p, li');
      return block != null && block.textContent?.trim() !== el.textContent?.trim();
    };
    const targets = [...document.querySelectorAll<HTMLElement>('a, button, select, input')]
      .filter((el) => el.checkVisibility() && el.getBoundingClientRect().top >= 0)
      .filter((el) => !(el.tagName === 'A' && inline(el)))
      .map((el) =>
        el instanceof HTMLInputElement && ['checkbox', 'radio'].includes(el.type)
          ? (el.closest('label') ?? el)
          : el
      );
    return targets
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width < 44 || r.height < 44;
      })
      .map((el) => el.outerHTML.slice(0, 80));
  });
}
