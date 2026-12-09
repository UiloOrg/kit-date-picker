import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const openPage = async (page: Page, demo = 'basic'): Promise<void> => {
  await page.addInitScript(() => {
    document.documentElement.setAttribute('data-uilo-touch', '');
  });
  await page.goto(`/?demo=${demo}`);
  await page.locator('.u-date-picker').first().waitFor();
};

test('移动端 · 底部面板贴底且 ≤80dvh', async ({ page }, testInfo) => {
  await openPage(page);
  await page.locator('.u-date-picker__input').first().click();
  const drawer = page.locator('.u-drawer').first();
  await expect(drawer).toBeVisible();

  const metrics = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.u-drawer');
    const rect = panel?.getBoundingClientRect();
    return {
      width: rect?.width ?? 0,
      height: rect?.height ?? 0,
      bottom: rect?.bottom ?? 0,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      overflow: panel ? panel.scrollWidth - panel.clientWidth : 0,
    };
  });
  expect(metrics.width).toBeGreaterThanOrEqual(metrics.viewportWidth - 2);
  expect(metrics.height).toBeLessThanOrEqual(metrics.viewportHeight * 0.8 + 2);
  expect(Math.abs(metrics.bottom - metrics.viewportHeight)).toBeLessThanOrEqual(2);
  expect(metrics.overflow).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '01-sheet', { selector: '.u-drawer', kind: 'after' });
});

test('移动端 · 触控目标 ≥44px 与输入字号 ≥16px', async ({ page }, testInfo) => {
  await openPage(page);
  const fontSize = await page.evaluate(() => {
    const input = document.querySelector<HTMLElement>('.u-date-picker__input');
    return input ? Number.parseFloat(getComputedStyle(input).fontSize) : 0;
  });
  expect(fontSize).toBeGreaterThanOrEqual(16);

  await page.locator('.u-date-picker__input').first().click();
  await expect(page.locator('.u-drawer').first()).toBeVisible();
  const tooSmall = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.u-calendar__day, .u-calendar__nav')]
      .map((element) => element.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && (rect.width < 43.5 || rect.height < 43.5))
      .map((rect) => ({ width: Math.round(rect.width), height: Math.round(rect.height) })),
  );
  expect(tooSmall).toEqual([]);
  await captureStep(page, testInfo, '02-touch', { selector: '.u-drawer', kind: 'focus' });
});

test('移动端 · 选择后确认关闭并返回焦点', async ({ page }, testInfo) => {
  await openPage(page);
  const input = page.locator('.u-date-picker__input').first();
  await input.click();
  const drawer = page.locator('.u-drawer').first();
  await drawer.locator('.u-calendar__day').nth(20).click();
  await drawer.getByRole('button', { name: '确认' }).click();
  await expect(page.locator('.u-drawer')).toBeHidden();
  await expect(input).toBeFocused();
  await captureStep(page, testInfo, '03-selected', { selector: '.u-date-picker', kind: 'after' });
});

test('移动端 · 区间两段与最大范围提示', async ({ page }, testInfo) => {
  await openPage(page, 'range');
  await page.getByPlaceholder('选择区间').first().click();
  const drawer = page.locator('.u-drawer').first();
  await expect(drawer.locator('.u-date-picker__range-summary')).toBeVisible();
  await expect(drawer.locator('.u-date-picker__range-hint')).toContainText('31');
  await drawer.locator('.u-calendar__day').nth(20).click();
  await expect(drawer.getByRole('button', { name: '确认' })).toBeEnabled();
  await captureStep(page, testInfo, '04-range', { selector: '.u-drawer', kind: 'after' });
});

test('移动端 · 月份使用可滚动列表', async ({ page }, testInfo) => {
  await openPage(page, 'types');
  await page.getByPlaceholder('月份').first().click();
  const drawer = page.locator('.u-drawer').first();
  await expect(drawer.locator('.u-unit-list')).toBeVisible();
  const items = drawer.locator('.u-unit-list__item');
  await expect(items).toHaveCount(12);
  const height = await items.first().evaluate((element) => element.getBoundingClientRect().height);
  expect(height).toBeGreaterThanOrEqual(43.5);
  await captureStep(page, testInfo, '05-month-list', { selector: '.u-drawer', kind: 'after' });
});
