import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

const openCoverage = async (page: Page): Promise<string[]> => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?demo=coverage');
  await page.locator('#dp-main').waitFor();
  return errors;
};

const todayKey = (): string => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
    today.getDate(),
  ).padStart(2, '0')}`;
};

test('日期选择覆盖 · 触发器键盘、暴露实例、模式与内部组件', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const main = page.locator('#dp-main');
  const popover = page.locator('.u-popover');

  await page.locator('#dp-read').click();
  await expect(page.locator('#dp-main-output')).toContainText('u-date-picker__host');
  await expect(page.locator('#dp-main-output')).toContainText('popover');

  await page.locator('#dp-focus').click();
  await expect(main).toBeFocused();
  await main.press('ArrowDown');
  await expect(popover).toBeVisible();
  await expect(main).toHaveAttribute('aria-expanded', 'true');
  await popover.getByRole('button', { name: '今天' }).click();
  await expect(popover).toBeHidden();
  await expect(main).toHaveValue(todayKey());

  await main.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-calendar .u-calendar__nav').nth(1).click();
  await expect(page.locator('#dp-main-panel')).not.toHaveText('');
  await captureStep(page, testInfo, '01-main-open', { selector: '.u-popover', kind: 'after' });

  await main.press('Escape');
  await expect(popover).toBeHidden();
  await expect(main).toBeFocused();

  await main.click();
  await expect(popover).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  await main.click();
  await expect(popover).toBeVisible();
  await page.locator('#dp-toggle-mode').click();
  await expect(popover).toBeHidden();
  await page.locator('#dp-toggle-mode').click();
  await main.click();
  await expect(popover).toBeVisible();
  await main.press('Escape');
  await expect(popover).toBeHidden();

  await page.locator('#dp-open').click();
  await expect(popover).toBeVisible();
  await page.locator('#dp-close').click();
  await expect(popover).toBeHidden();

  const sub = page.locator('#dp-sub');
  await sub.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-popover__title')).toHaveText('面板标题');
  await expect(popover.locator('.u-calendar__week-number').first()).toBeVisible();
  await expect(popover.locator('.dp-cell').first()).toBeVisible();
  await popover.locator('.u-calendar__day[data-date="2026-06-20"]').click();
  await expect(popover).toBeHidden();
  await expect(sub).toHaveValue('2026-06-20');

  const custom = page.locator('#dp-custom');
  await custom.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-unit-grid__cell')).toHaveCount(4);
  await popover.locator('.u-unit-grid__cell').first().click();
  await expect(popover).toBeHidden();
  await expect(custom).toHaveValue('2026-01-01');

  await main.focus();
  await main.press('Backspace');
  await expect(main).toHaveValue('');
  await expect(page.locator('#dp-main-clears')).toHaveText('1');

  await page.locator('#dp-set-value').click();
  await expect(main).toHaveValue('2026-08-09');

  await page.locator('#dp-clear-expose').click();
  await expect(main).toHaveValue('');
  await expect(page.locator('#dp-main-clears')).toHaveText('2');
  await expect(main).toBeFocused();

  const disabled = page.locator('#dp-disabled');
  await disabled.dispatchEvent('click', { bubbles: true });
  await disabled.focus();
  await page.keyboard.press('Enter');
  await page.locator('#dp-disabled-open').click();
  await page.locator('#dp-disabled-clear').click();
  await expect(page.locator('.u-popover')).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('日期选择覆盖 · 范围面板、翻月、今天与清空', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const input = page.locator('#dp-range');
  const popover = page.locator('.u-popover');

  await expect(input).toHaveValue('2026-06-10');
  await input.click();
  await expect(popover).toBeVisible();
  const leading = popover.locator(
    '.u-date-picker__month:not(.u-date-picker__month--trailing) .u-calendar',
  );
  const trailing = popover.locator('.u-date-picker__month--trailing .u-calendar');
  await expect(popover.locator('.u-date-picker__month .u-calendar')).toHaveCount(2);

  const leadingTitle = await leading.locator('.u-calendar__title').textContent();
  const trailingTitle = await trailing.locator('.u-calendar__title').textContent();
  await leading.locator('.u-calendar__nav').nth(1).click();
  await expect(leading.locator('.u-calendar__title')).not.toHaveText(leadingTitle ?? '');
  await expect(page.locator('#dp-range-panel')).not.toHaveText('');
  await trailing.locator('.u-calendar__nav').nth(1).click();
  await expect(trailing.locator('.u-calendar__title')).not.toHaveText(trailingTitle ?? '');

  await leading.locator('.u-calendar__day[data-date="2026-08-20"]').click();
  await expect(popover).toBeHidden();
  await expect(input).toHaveValue('2026-06-10 ~ 2026-08-20');

  await input.click();
  await expect(popover).toBeVisible();
  await popover.getByRole('button', { name: '今天' }).click();
  const key = todayKey();
  await expect(input).toHaveValue(key);
  await captureStep(page, testInfo, '02-range-today', {
    selector: '.u-popover',
    kind: 'after',
  });
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();

  await page.locator('.u-date-picker__host:has(#dp-range) .u-date-picker__clear').click();
  await expect(input).toHaveValue('');

  expect(errors).toEqual([]);
});

test('日期选择覆盖 · 范围确认、超限、取消与快捷项', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const popover = page.locator('.u-popover');
  const confirmRange = page.locator('#dp-range-confirm');

  await confirmRange.click();
  await expect(popover).toBeVisible();
  const leading = popover.locator(
    '.u-date-picker__month:not(.u-date-picker__month--trailing) .u-calendar',
  );
  const trailing = popover.locator('.u-date-picker__month--trailing .u-calendar');
  const confirmButton = popover.locator('.u-date-picker__action--primary');
  const hint = popover.locator('.u-date-picker__range-hint');

  await trailing.locator('.u-calendar__day[data-date="2026-07-20"]').click();
  await expect(hint).toHaveClass(/is-invalid/);
  await expect(confirmButton).toBeDisabled();

  await leading.locator('.u-calendar__day[data-date="2026-06-25"]').click();
  await expect(confirmButton).toBeDisabled();
  await leading.locator('.u-calendar__day[data-date="2026-06-30"]').click();
  await expect(hint).not.toHaveClass(/is-invalid/);
  await expect(confirmButton).toBeEnabled();
  await confirmButton.click();
  await expect(popover).toBeHidden();
  await expect(confirmRange).toHaveValue('2026-06-25 ~ 2026-06-30');

  await confirmRange.click();
  await expect(popover).toBeVisible();
  await popover.getByRole('button', { name: '今天' }).click();
  await expect(confirmButton).toBeDisabled();
  await popover.locator('.u-date-picker__action:not(.u-date-picker__action--primary)').click();
  await expect(popover).toBeHidden();
  await expect(confirmRange).toHaveValue('2026-06-25 ~ 2026-06-30');
  await expect(confirmRange).toBeFocused();

  await confirmRange.click();
  await expect(popover).toBeVisible();
  await expect(confirmButton).toBeEnabled();
  await popover.locator('.u-date-picker__action:not(.u-date-picker__action--primary)').click();
  await expect(popover).toBeHidden();

  const readonly = page.locator('#dp-readonly-confirm');
  await readonly.click();
  await expect(popover).toBeVisible();
  const readonlyConfirm = popover.locator('.u-date-picker__action--primary');
  await expect(readonlyConfirm).toBeEnabled();
  await readonlyConfirm.click();
  await expect(popover).toBeVisible();
  await expect(readonly).toHaveValue('2026-06-15');
  await popover.locator('.u-date-picker__action:not(.u-date-picker__action--primary)').click();
  await expect(popover).toBeHidden();

  const shortcutSingle = page.locator('#dp-shortcut-single');
  await shortcutSingle.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-date-picker__shortcut').nth(0).click();
  await expect(popover).toBeHidden();
  await expect(shortcutSingle).toHaveValue('2026-07-01');
  await shortcutSingle.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-date-picker__shortcut').nth(1).click();
  await expect(popover).toBeHidden();
  await expect(shortcutSingle).toHaveValue('2026-07-02');

  const shortcutRange = page.locator('#dp-shortcut-range');
  await shortcutRange.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-date-picker__shortcut').nth(1).click();
  await expect(popover).toBeVisible();
  await expect(shortcutRange).toHaveValue('2026-07-01 ~ 2026-07-02');
  await popover.locator('.u-date-picker__shortcut').nth(0).click();
  await expect(popover).toBeHidden();
  await expect(shortcutRange).toHaveValue('2026-07-01 ~ 2026-07-04');
  await captureStep(page, testInfo, '03-shortcut-range', {
    selector: '#dp-shortcut-range',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

test('日期选择覆盖 · 可输入单日、范围与季度', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const editable = page.locator('#dp-editable');
  const editableRange = page.locator('#dp-editable-range');
  const editableQuarter = page.locator('#dp-editable-quarter');

  await expect(editable).toHaveValue('2026/06/15');
  await editable.focus();
  await page.mouse.click(5, 5);
  await expect(editable).toHaveValue('2026/06/15');

  await editable.fill('2026/07/04');
  await editable.press('Enter');
  await expect(editable).toHaveValue('2026/07/04');
  await expect(page.locator('#dp-editable-changes')).toHaveText('1');

  await editable.fill('bad');
  await editable.press('Enter');
  await expect(editable).toHaveValue('2026/07/04');
  await expect(editable).toHaveAttribute('aria-invalid', 'true');

  await editable.fill('0000/01/01');
  await editable.press('Enter');
  await expect(editable).toHaveValue('2026/07/04');

  await editable.fill('2026/13/01');
  await editable.press('Enter');
  await expect(editable).toHaveValue('2026/07/04');

  await editable.fill('2026/02/31');
  await editable.press('Enter');
  await expect(editable).toHaveValue('2026/07/04');

  await editable.fill('2026/08/09');
  await page.mouse.click(5, 5);
  await expect(editable).toHaveValue('2026/08/09');
  await expect(page.locator('#dp-editable-changes')).toHaveText('2');

  await editable.fill('2026/09/99');
  await page.mouse.click(5, 5);
  await expect(editable).toHaveValue('2026/08/09');

  await expect(editableRange).toHaveValue('2026/06/01');
  await editableRange.fill('2026/06/01 ~ 2026/06/10');
  await editableRange.press('Enter');
  await expect(editableRange).toHaveValue('2026/06/01 ~ 2026/06/10');
  await editableRange.fill('2026/06/01 ~');
  await editableRange.press('Enter');
  await expect(editableRange).toHaveValue('2026/06/01 ~ 2026/06/10');
  await editableRange.fill('2026/02/31 ~ 2026/03/01');
  await editableRange.press('Enter');
  await expect(editableRange).toHaveValue('2026/06/01 ~ 2026/06/10');

  await editableRange.fill('2026/6/1 ~ 2026/8/1');
  await page.mouse.click(5, 5);
  await expect(editableRange).toHaveValue('2026/06/01 ~ 2026/06/10');
  await expect(editableRange).toHaveAttribute('aria-invalid', 'true');
  await captureStep(page, testInfo, '04-editable-range', {
    selector: '#dp-editable-range',
    kind: 'after',
  });

  await expect(editableQuarter).toHaveValue('2026 2');
  await editableQuarter.fill('2026 2');
  await editableQuarter.press('Enter');
  await expect(editableQuarter).toHaveValue('2026 2');
  await editableQuarter.fill('2026 9');
  await editableQuarter.press('Enter');
  await expect(editableQuarter).toHaveValue('2026 2');
  await editableQuarter.fill('2026');
  await editableQuarter.press('Enter');
  await expect(editableQuarter).toHaveValue('2026 2');

  expect(errors).toEqual([]);
});

test('日期选择覆盖 · 单位网格单值与范围', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const popover = page.locator('.u-popover');

  const month = page.locator('#dp-month');
  await month.click();
  await expect(popover).toBeVisible();
  const monthGrid = popover.locator('.u-unit-grid--month');
  await expect(monthGrid.locator('.u-unit-grid__cell')).toHaveCount(12);
  const monthTitle = await monthGrid.locator('.u-unit-grid__title').textContent();
  await monthGrid.locator('.u-unit-grid__nav').nth(1).click();
  await expect(monthGrid.locator('.u-unit-grid__title')).not.toHaveText(monthTitle ?? '');
  await monthGrid.locator('.u-unit-grid__nav').nth(0).click();
  await monthGrid.locator('.u-unit-grid__cell[data-date="2026-08-01"]').click();
  await expect(popover).toBeHidden();
  await expect(month).toHaveValue('2026-08');

  const year = page.locator('#dp-year');
  await year.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-unit-grid--year .u-unit-grid__cell')).toHaveCount(12);
  await popover.locator('.u-unit-grid__cell[data-date="2026-01-01"]').click();
  await expect(popover).toBeHidden();
  await expect(year).toHaveValue('2026');

  const quarter = page.locator('#dp-quarter');
  await quarter.click();
  await expect(popover).toBeVisible();
  await expect(popover.locator('.u-unit-grid--quarter .u-unit-grid__cell')).toHaveCount(4);
  await popover.locator('.u-unit-grid__cell[data-date="2026-07-01"]').click();
  await expect(popover).toBeHidden();
  await expect(quarter).toHaveValue('2026 3');

  const monthRange = page.locator('#dp-month-range');
  await monthRange.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-unit-grid__cell[data-date="2026-09-01"]').click();
  await expect(popover).toBeHidden();
  await expect(monthRange).toHaveValue('2026-06 ~ 2026-09');

  await monthRange.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-unit-grid__cell[data-date="2026-03-01"]').click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-unit-grid__cell[data-date="2026-05-01"]').click();
  await expect(popover).toBeHidden();
  await expect(monthRange).toHaveValue('2026-03 ~ 2026-05');

  const earlier = page.locator('#dp-month-range-earlier');
  await earlier.click();
  await expect(popover).toBeVisible();
  await popover.locator('.u-unit-grid__cell[data-date="2026-04-01"]').click();
  await expect(popover).toBeHidden();
  await expect(earlier).toHaveValue('2026-04 ~ 2026-06');

  const limit = page.locator('#dp-month-range-limit');
  await limit.click();
  await expect(popover).toBeVisible();
  const confirmButton = popover.locator('.u-date-picker__action--primary');
  await popover.locator('.u-unit-grid__cell[data-date="2026-08-01"]').click();
  await expect(popover).toBeVisible();
  await expect(confirmButton).toBeDisabled();
  await popover.locator('.u-unit-grid__cell[data-date="2026-07-01"]').click();
  await expect(confirmButton).toBeDisabled();
  await popover.locator('.u-unit-grid__cell[data-date="2026-08-01"]').click();
  await expect(confirmButton).toBeEnabled();
  await captureStep(page, testInfo, '05-month-limit', {
    selector: '.u-popover',
    kind: 'after',
  });
  await confirmButton.click();
  await expect(popover).toBeHidden();
  await expect(limit).toHaveValue('2026-07 ~ 2026-08');

  expect(errors).toEqual([]);
});

test('日期选择覆盖 · 底部单位列表、翻页与确认', async ({ page }, testInfo) => {
  const errors = await openCoverage(page);
  const drawer = page.locator('.u-drawer:visible');

  const sheetMonth = page.locator('#dp-sheet-month');
  await sheetMonth.click();
  await expect(drawer).toBeVisible();
  const monthList = drawer.locator('.u-unit-list--month');
  await expect(monthList.locator('.u-unit-list__item')).toHaveCount(12);
  await expect(monthList.locator('.u-unit-list__item.is-in-range')).toHaveCount(5);
  await monthList.locator('.u-unit-list__item').nth(2).click();
  await monthList.locator('.u-unit-list__item').nth(0).click();
  await captureStep(page, testInfo, '06-sheet-month', {
    selector: '.u-drawer',
    kind: 'after',
  });
  const monthConfirm = drawer.locator('[data-uilo-drawer-action="confirm"]');
  await expect(monthConfirm).toBeEnabled();
  await monthConfirm.click();
  await expect(drawer).toBeHidden();
  await expect(sheetMonth).toHaveValue('2026-01 ~ 2026-03');
  await expect(sheetMonth).toBeFocused();

  const sheetYear = page.locator('#dp-sheet-year');
  await sheetYear.click();
  await expect(drawer).toBeVisible();
  const yearList = drawer.locator('.u-unit-list--year');
  const yearTitle = yearList.locator('.u-unit-list__title');
  await expect(yearTitle).toHaveText(/^\d{4}–\d{4}$/);
  const beforeYearTitle = await yearTitle.textContent();
  await expect(yearList.locator('.u-unit-list__item.is-selected')).toHaveCount(2);
  await yearList.locator('.u-unit-list__nav').nth(1).click();
  await expect(yearTitle).not.toHaveText(beforeYearTitle ?? '');
  await expect(yearTitle).toContainText('2028');
  await yearList.locator('.u-unit-list__nav').nth(0).click();
  await expect(yearTitle).toHaveText(beforeYearTitle ?? '');
  await yearList.locator('.u-unit-list__item').nth(8).click();
  await yearList.locator('.u-unit-list__item').nth(10).click();
  const yearConfirm = drawer.locator('[data-uilo-drawer-action="confirm"]');
  await expect(yearConfirm).toBeEnabled();
  await yearConfirm.click();
  await expect(drawer).toBeHidden();
  await expect(sheetYear).toHaveValue('2024 ~ 2026');
  await expect(sheetYear).toBeFocused();

  const sheetQuarter = page.locator('#dp-sheet-quarter');
  await sheetQuarter.click();
  await expect(drawer).toBeVisible();
  const quarterList = drawer.locator('.u-unit-list--quarter');
  await expect(quarterList.locator('.u-unit-list__item')).toHaveCount(4);
  await expect(quarterList.locator('.u-unit-list__item.is-selected')).toHaveCount(1);
  await quarterList.locator('.u-unit-list__item').nth(2).click();
  const quarterConfirm = drawer.locator('[data-uilo-drawer-action="confirm"]');
  await expect(quarterConfirm).toBeEnabled();
  await quarterConfirm.click();
  await expect(drawer).toBeHidden();
  await expect(sheetQuarter).toHaveValue('2026 3');
  await expect(sheetQuarter).toBeFocused();

  expect(errors).toEqual([]);
});
