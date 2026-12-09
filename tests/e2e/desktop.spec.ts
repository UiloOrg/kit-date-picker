import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

test('桌面端 · 打开面板并选择日期', async ({ page }, testInfo) => {
  await page.goto('/');
  const input = page.locator('.u-date-picker__input').first();
  await expect(input).toHaveValue('2026-06-15');
  await input.click();
  const panel = page.locator('.u-popover .u-date-picker__panel');
  await expect(panel).toBeVisible();
  await panel.locator('[data-date="2026-06-20"]').click();
  await expect(input).toHaveValue('2026-06-20');
  await captureStep(page, testInfo, '01-selected', { selector: '.u-date-picker', kind: 'after' });
});

test('桌面端 · 可输入日期', async ({ page }, testInfo) => {
  await page.goto('/?demo=editable');
  const editable = page.getByPlaceholder('输入或选择日期').first();
  await editable.fill('2026/08/09');
  await editable.press('Enter');
  await expect(editable).toHaveValue('2026/08/09');
  await captureStep(page, testInfo, '03-editable', { selector: '.u-date-picker', kind: 'after' });
});

test('桌面端 · 快捷项点击后关闭面板', async ({ page }, testInfo) => {
  await page.goto('/?demo=shortcuts');
  await page.getByPlaceholder('选择日期').first().click();
  const popover = page.locator('.u-popover');
  await expect(popover).toBeVisible();
  await popover.locator('.u-date-picker__shortcut').first().click();
  await expect(popover).toBeHidden();
  await captureStep(page, testInfo, '04-shortcut', {
    selector: '.u-date-picker',
    kind: 'after',
  });
});

test('桌面端 · 双月范围面板', async ({ page }, testInfo) => {
  await page.goto('/?demo=range');
  await page.getByPlaceholder('选择区间').first().click();
  const panel = page.locator('.u-popover .u-date-picker__panel');
  await expect(panel.locator('.u-calendar')).toHaveCount(2);
  const trailingDisplay = await panel
    .locator('.u-date-picker__month--trailing')
    .evaluate((element) => getComputedStyle(element).display);
  expect(trailingDisplay).toBe('block');
  await captureStep(page, testInfo, '05-range', { selector: '.u-popover', kind: 'after' });
});

test('桌面端 · 页面与面板无横向溢出', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.locator('.u-date-picker').first().waitFor();
  await page.locator('.u-date-picker__input').first().click();
  const overflow = await page.evaluate(() => {
    const root = document.scrollingElement ?? document.body;
    const panel = document.querySelector<HTMLElement>('.u-popover');
    return {
      page: root.scrollWidth - root.clientWidth,
      panel: panel ? panel.scrollWidth - panel.clientWidth : 0,
    };
  });
  expect(overflow.page).toBeLessThanOrEqual(1);
  expect(overflow.panel).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '02-layout', { selector: '.u-popover', kind: 'focus' });
});
