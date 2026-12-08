import { expect, type Locator, type Page } from '@playwright/test';

export const KEY = 'sqd:v1';
export const ALL_ITEMS = ['schwibbogen', 'ziegelbogen', 'elbwelle'];
const done = { status: 'erledigt', attempts: 1, hints: 0 };
export const allDone = { fichtelberg: done, goeltzschtal: done, meissen: done };

/** A group name unique per run, so parallel runs never share state by accident. */
export const uniqueGroup = (prefix = 'Gruppe') => `${prefix} ${Math.random().toString(36).slice(2, 7)}`;

/** Opens `hash` with `state` stored under `sqd:v1` (merged over defaults by the app). */
export async function open(page: Page, hash: string, state?: object) {
  await page.goto(`/${hash}`);
  if (state != null) {
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(state)]);
    await page.reload();
  }
  await expect(page.locator('h1')).toBeVisible();
}

/** Presses Tab until `target` has focus; fails if it is not reachable within `max` steps. */
export async function tabTo(page: Page, target: Locator, max = 40) {
  for (let i = 0; i < max; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  await expect(target).toBeFocused();
}

export const stored = (page: Page) => page.evaluate((k) => localStorage.getItem(k), KEY);
