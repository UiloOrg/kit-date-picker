import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';

import { UDatePicker } from '../src';
import UnitListPanel from '../src/UnitListPanel.vue';

enableAutoUnmount(afterEach);

const mountPicker = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(UDatePicker, {
    props: { modelValue: '2026-06-15', placeholder: '选择日期', ...props },
    attachTo: document.body,
    slots,
  });

const openPicker = async (wrapper: ReturnType<typeof mountPicker>): Promise<void> => {
  await wrapper.find('.u-popover__trigger').trigger('click');
  await nextTick();
  await nextTick();
};

describe('UDatePicker', () => {
  it('把 ISO 字符串格式化为展示文本', () => {
    const wrapper = mountPicker();
    const input = wrapper.find('.u-date-picker__input').element as HTMLInputElement;
    expect(input.value).toBe('2026-06-15');
  });

  it('支持自定义格式', () => {
    const wrapper = mountPicker({ format: 'yyyy/MM/dd' });
    const input = wrapper.find('.u-date-picker__input').element as HTMLInputElement;
    expect(input.value).toBe('2026/06/15');
  });

  it('清空发出 null 与 clear', async () => {
    const wrapper = mountPicker({ clearable: true });
    await wrapper.find('.u-date-picker__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('禁用时不可展开', async () => {
    const wrapper = mountPicker({ disabled: true });
    await wrapper.find('.u-popover__trigger').trigger('click');
    await nextTick();
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('false');
  });

  it('键盘 ArrowDown 展开并发出 visibleChange', async () => {
    const wrapper = mountPicker();
    await wrapper.find('.u-date-picker__input').trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('true');
    expect(wrapper.emitted('visibleChange')?.at(-1)).toEqual([true]);
  });

  it('月份类型渲染 12 个单位格', async () => {
    const wrapper = mountPicker({ type: 'month', modelValue: new Date(2026, 5, 1) });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-unit-grid__cell')).toHaveLength(12);
  });

  it('范围模式展示起始值', () => {
    const wrapper = mountPicker({ range: true, modelValue: [new Date(2026, 5, 10), null] });
    const input = wrapper.find('.u-date-picker__input').element as HTMLInputElement;
    expect(input.value).toBe('2026-06-10');
  });

  it('日历点击发出 Date', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const day = document.querySelector<HTMLElement>('[data-date="2026-06-20"]');
    day?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value).toBeInstanceOf(Date);
    expect(value.getDate()).toBe(20);
  });

  it('透传内部 popover 标题插槽', async () => {
    const wrapper = mountPicker({}, { 'sub-component-popover-title': '面板标题' });
    await openPicker(wrapper);
    expect(document.querySelector('.u-popover__title')?.textContent?.trim()).toBe('面板标题');
  });

  it('透传内部日历 props', async () => {
    const wrapper = mountPicker({
      subComponents: { calendar: { props: { showWeekNumbers: true } } },
    });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-calendar__week-number')).toHaveLength(6);
  });

  it('editable 输入日期后 Enter 提交 Date', async () => {
    const wrapper = mountPicker({ editable: true });
    const input = wrapper.find('.u-date-picker__input');
    await input.setValue('2026-07-04');
    await input.trigger('keydown', { key: 'Enter' });
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getMonth()).toBe(6);
    expect(value.getDate()).toBe(4);
  });

  it('editable 非法输入失焦回退并标记 aria-invalid', async () => {
    const wrapper = mountPicker({ editable: true });
    const input = wrapper.find('.u-date-picker__input');
    await input.setValue('not-a-date');
    await input.trigger('blur');
    expect((input.element as HTMLInputElement).value).toBe('2026-06-15');
    expect(input.attributes('aria-invalid')).toBe('true');
  });

  it('shortcuts 点击立即应用', async () => {
    const wrapper = mountPicker({
      shortcuts: [{ label: '固定日期', value: new Date(2026, 6, 4) }],
    });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('.u-date-picker__shortcut')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getDate()).toBe(4);
    expect(value.getMonth()).toBe(6);
  });

  it('showToday 选择今天', async () => {
    const wrapper = mountPicker({ showToday: true, todayLabel: '今天' });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('.u-date-picker__today')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    const today = new Date();
    expect(value.getDate()).toBe(today.getDate());
  });

  it('needConfirm 选择后点击确认才提交', async () => {
    const wrapper = mountPicker({ needConfirm: true });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('[data-date="2026-06-20"]')?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    document.querySelector<HTMLElement>('.u-date-picker__action--primary')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getDate()).toBe(20);
  });

  it('范围模式渲染双月面板', async () => {
    const wrapper = mountPicker({ range: true, modelValue: [new Date(2026, 5, 10), null] });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-calendar')).toHaveLength(2);
  });

  it('maxRange 超出时禁用确认', async () => {
    const wrapper = mountPicker({
      range: true,
      needConfirm: true,
      maxRange: 7,
      modelValue: [new Date(2026, 5, 1), new Date(2026, 5, 20)],
    });
    await openPicker(wrapper);
    const confirm = document.querySelector<HTMLButtonElement>('.u-date-picker__action--primary');
    expect(confirm?.disabled).toBe(true);
  });

  it('singlePanel 范围模式只渲染单个月份面板', async () => {
    const wrapper = mountPicker({
      range: true,
      singlePanel: true,
      modelValue: [new Date(2026, 5, 10), null],
    });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-calendar')).toHaveLength(1);
  });

  it('日历切换月份时发出 panelChange', async () => {
    const wrapper = mountPicker();
    await openPicker(wrapper);
    const grid = document.querySelector<HTMLElement>('.u-calendar__grid');
    grid?.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true }));
    await nextTick();
    const month = wrapper.emitted('panelChange')?.at(-1)?.[0] as Date;
    expect(month.getMonth()).toBe(6);
  });

  it('透传内部日历 cell 插槽', async () => {
    const wrapper = mount(UDatePicker, {
      props: { modelValue: '2026-06-15', placeholder: '选择日期' },
      attachTo: document.body,
      slots: {
        'sub-component-calendar-cell': (scope: { dayNumber: number }) =>
          h('span', { class: 'custom-cell' }, String(scope.dayNumber)),
      },
    });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.custom-cell').length).toBeGreaterThan(0);
  });

  it('subComponents.calendar.slots.cell 函数可渲染', async () => {
    const wrapper = mountPicker({
      subComponents: {
        calendar: {
          slots: {
            cell: (scope: { dayNumber: number }) =>
              h('span', { class: 'function-cell' }, String(scope.dayNumber)),
          },
        },
      },
    });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.function-cell').length).toBeGreaterThan(0);
  });

  it('范围日历点击补全结束日并关闭面板', async () => {
    const wrapper = mountPicker({ range: true, modelValue: [new Date(2026, 5, 10), null] });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('[data-date="2026-06-15"]')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [Date, Date];
    expect(Array.isArray(value)).toBe(true);
    expect(value[0].getMonth()).toBe(5);
    expect(value[0].getDate()).toBe(10);
    expect(value[1].getDate()).toBe(15);
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('false');
  });

  it('范围模式双月面板透传 cell 插槽', async () => {
    const wrapper = mount(UDatePicker, {
      props: {
        modelValue: [new Date(2026, 5, 10), new Date(2026, 5, 20)],
        range: true,
        placeholder: '选择日期',
      },
      attachTo: document.body,
      slots: {
        'sub-component-calendar-cell': (scope: { dayNumber: number }) =>
          h('span', { class: 'trailing-cell' }, String(scope.dayNumber)),
      },
    });
    await openPicker(wrapper);
    expect(document.querySelector('.u-date-picker__month--trailing .trailing-cell')).not.toBeNull();
  });

  it('范围快捷项数组归一化到单位月初', async () => {
    const wrapper = mountPicker({
      type: 'month',
      range: true,
      shortcuts: [{ label: '季度', value: [new Date(2026, 6, 15), new Date(2026, 8, 20)] }],
    });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('.u-date-picker__shortcut')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [Date, Date];
    expect(Array.isArray(value)).toBe(true);
    expect(value[0].getMonth()).toBe(6);
    expect(value[0].getDate()).toBe(1);
    expect(value[1].getMonth()).toBe(8);
    expect(value[1].getDate()).toBe(1);
  });

  it('范围超出最大天数时渲染提示、今天图标并提交起始日', async () => {
    const wrapper = mountPicker({
      range: true,
      maxRange: 7,
      modelValue: [new Date(2026, 5, 1), new Date(2026, 5, 20)],
      rangeHint: '最多 7 天',
      showToday: true,
    });
    await openPicker(wrapper);
    const hint = document.querySelector<HTMLElement>('.u-date-picker__range-hint');
    expect(hint?.textContent?.trim()).toBe('最多 7 天');
    expect(hint?.classList.contains('is-invalid')).toBe(true);
    expect(document.querySelector('.u-date-picker__today-dot')).not.toBeNull();
    document.querySelector<HTMLElement>('.u-date-picker__today')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [Date, null];
    expect(Array.isArray(value)).toBe(true);
    expect(value[0]).toBeInstanceOf(Date);
    expect(value[1]).toBeNull();
  });

  it('editable range 输入合法区间提交 Date 数组', async () => {
    const wrapper = mountPicker({ editable: true, range: true, modelValue: null });
    const input = wrapper.find('.u-date-picker__input');
    await input.setValue('2026-07-01 ~ 2026-07-05');
    await input.trigger('keydown', { key: 'Enter' });
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [Date, Date];
    expect(Array.isArray(value)).toBe(true);
    expect(value[0].getMonth()).toBe(6);
    expect(value[0].getDate()).toBe(1);
    expect(value[1].getDate()).toBe(5);
  });

  it('editable range 缺少结束日期时标记无效', async () => {
    const wrapper = mountPicker({ editable: true, range: true, modelValue: null });
    const input = wrapper.find('.u-date-picker__input');
    await input.setValue('2026-07-01');
    await input.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(input.attributes('aria-invalid')).toBe('true');
  });

  it('editable range 超出最大天数时标记无效', async () => {
    const wrapper = mountPicker({ editable: true, range: true, maxRange: 3, modelValue: null });
    const input = wrapper.find('.u-date-picker__input');
    await input.setValue('2026-07-01 ~ 2026-07-10');
    await input.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(input.attributes('aria-invalid')).toBe('true');
  });

  it('单位月单选后提交月初并关闭面板', async () => {
    const wrapper = mountPicker({ type: 'month', modelValue: new Date(2026, 5, 1) });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('[data-date="2026-03-01"]')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getMonth()).toBe(2);
    expect(value.getDate()).toBe(1);
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('false');
  });

  it('单位年网格翻页并选择年份', async () => {
    const wrapper = mountPicker({ type: 'year', modelValue: new Date(2026, 5, 1) });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-unit-grid__cell')).toHaveLength(12);
    expect(document.querySelector('.u-unit-grid__title')?.textContent).toContain('2020');
    const navs = document.querySelectorAll<HTMLElement>('.u-unit-grid__nav');
    navs[1]?.click();
    await nextTick();
    await nextTick();
    const panel = wrapper.emitted('panelChange')?.at(-1)?.[0] as Date;
    expect(panel.getFullYear()).toBe(2036);
    expect(document.querySelector('.u-unit-grid__title')?.textContent).toContain('2030');
    document.querySelector<HTMLElement>('[data-date="2036-01-01"]')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getFullYear()).toBe(2036);
    expect(value.getMonth()).toBe(0);
  });

  it('单位季度网格选中并归一化到季度首月', async () => {
    const wrapper = mountPicker({ type: 'quarter', modelValue: new Date(2026, 5, 1) });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-unit-grid__cell')).toHaveLength(4);
    expect(document.querySelector('.u-unit-grid__cell.is-selected')?.textContent?.trim()).toBe(
      '4-6',
    );
    document.querySelector<HTMLElement>('[data-date="2026-07-01"]')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getMonth()).toBe(6);
    expect(value.getDate()).toBe(1);
  });

  it('未知单位类型按原始日期归一化', async () => {
    const wrapper = mountPicker({
      type: 'week',
      shortcuts: [{ label: '固定', value: new Date(2026, 6, 4, 15, 30) }],
    });
    await openPicker(wrapper);
    document.querySelector<HTMLElement>('.u-date-picker__shortcut')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getFullYear()).toBe(2026);
    expect(value.getMonth()).toBe(6);
    expect(value.getDate()).toBe(1);
  });

  it('单位月范围草稿可切换起止并在确认后提交', async () => {
    const wrapper = mountPicker({
      type: 'month',
      range: true,
      needConfirm: true,
      modelValue: [new Date(2026, 2, 1), new Date(2026, 7, 1)],
    });
    await openPicker(wrapper);
    expect(document.querySelectorAll('.u-unit-grid__cell.is-in-range').length).toBeGreaterThan(0);
    document.querySelector<HTMLElement>('[data-date="2026-07-01"]')?.click();
    await nextTick();
    document.querySelector<HTMLElement>('[data-date="2026-05-01"]')?.click();
    await nextTick();
    document.querySelector<HTMLElement>('[data-date="2026-09-01"]')?.click();
    await nextTick();
    document.querySelector<HTMLElement>('[data-date="2026-11-01"]')?.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    document.querySelector<HTMLElement>('.u-date-picker__action--primary')?.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [Date, Date];
    expect(value[0].getMonth()).toBe(8);
    expect(value[1].getMonth()).toBe(10);
  });

  it('单位网格方向键、Home/End 与 Enter 选择', async () => {
    const wrapper = mountPicker({ type: 'month', modelValue: new Date(2026, 5, 1) });
    await openPicker(wrapper);
    const body = document.querySelector<HTMLElement>('.u-unit-grid__body');
    expect(body).not.toBeNull();
    for (const key of ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End']) {
      body!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    }
    await nextTick();
    expect(
      document.querySelector<HTMLElement>('.u-unit-grid__cell[tabindex="0"]')?.dataset.date,
    ).toBe('2026-12-01');
    body!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getMonth()).toBe(11);
    expect(value.getDate()).toBe(1);
  });

  it('单位网格 PageUp/PageDown 翻页', async () => {
    const wrapper = mountPicker({ type: 'month', modelValue: new Date(2026, 5, 1) });
    await openPicker(wrapper);
    document
      .querySelector<HTMLElement>('.u-unit-grid__body')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageUp', bubbles: true }));
    await nextTick();
    const first = wrapper.emitted('panelChange')?.at(-1)?.[0] as Date;
    expect(first.getFullYear()).toBe(2025);
    document
      .querySelector<HTMLElement>('.u-unit-grid__body')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'PageDown', bubbles: true }));
    await nextTick();
    const last = wrapper.emitted('panelChange')?.at(-1)?.[0] as Date;
    expect(last.getFullYear()).toBe(2026);
    expect(last.getMonth()).toBe(0);
  });

  it('范围双月面板切换右侧月份发出 panelChange', async () => {
    const wrapper = mountPicker({ range: true, modelValue: [new Date(2026, 5, 10), null] });
    await openPicker(wrapper);
    const trailing = document.querySelector<HTMLElement>('.u-date-picker__month--trailing');
    expect(trailing).not.toBeNull();
    const navs = trailing!.querySelectorAll<HTMLElement>('.u-calendar__nav');
    navs[1]?.click();
    await nextTick();
    const month = wrapper.emitted('panelChange')?.at(-1)?.[0] as Date;
    expect(month.getMonth()).toBe(6);
  });

  it('实例 open/close 遵循禁用状态并暴露根与内部组件', async () => {
    const disabled = mountPicker({ disabled: true });
    const disabledVm = disabled.vm as unknown as { open: () => void };
    disabledVm.open();
    await nextTick();
    expect(disabled.find('.u-date-picker__input').attributes('aria-expanded')).toBe('false');

    const wrapper = mountPicker();
    const vm = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { popover: unknown; drawer: unknown };
      open: () => void;
      close: () => void;
    };
    vm.open();
    await nextTick();
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('true');
    vm.close();
    await nextTick();
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('false');
    expect(vm.root).toBeInstanceOf(HTMLElement);
    expect(vm.subComponents.popover).toBeTruthy();
    expect(vm.subComponents.drawer).toBeNull();
  });

  it('Escape 关闭已打开面板，Backspace 清空可清除值', async () => {
    const wrapper = mountPicker({ clearable: true });
    const input = wrapper.find('.u-date-picker__input');
    await input.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');
    await input.trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('false');
    await input.trigger('keydown', { key: 'Backspace' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('切换为 sheet 模式时关闭已打开面板', async () => {
    const wrapper = mountPicker({ mobileMode: 'popover' });
    const input = wrapper.find('.u-date-picker__input');
    await input.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('true');
    await wrapper.setProps({ mobileMode: 'sheet' });
    await nextTick();
    expect(input.attributes('aria-expanded')).toBe('false');
  });

  it('sheet 模式渲染移动抽屉并确认提交选择', async () => {
    const wrapper = mountPicker({ mobileMode: 'sheet', needConfirm: true });
    const vm = wrapper.vm as unknown as {
      root: HTMLElement | null;
      subComponents: { drawer: unknown };
    };
    expect(vm.root).toBeInstanceOf(HTMLElement);
    expect(vm.subComponents.drawer).toBeTruthy();
    await wrapper.find('.u-popover__trigger').trigger('click');
    const day = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer [data-date="2026-06-20"]');
      expect(element).not.toBeNull();
      return element!;
    });
    day.click();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    const confirm = document.querySelector<HTMLElement>('[data-uilo-drawer-action="confirm"]');
    expect(confirm).not.toBeNull();
    confirm!.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getDate()).toBe(20);
    expect(wrapper.find('.u-date-picker__input').attributes('aria-expanded')).toBe('false');
  });

  it('sheet 模式渲染范围摘要与失效提示', async () => {
    const wrapper = mountPicker({
      mobileMode: 'sheet',
      range: true,
      maxRange: 7,
      modelValue: [new Date(2026, 5, 1), new Date(2026, 5, 20)],
      rangeStartLabel: '开始',
      rangeEndLabel: '结束',
      rangeHint: '最多 7 天',
    });
    await wrapper.find('.u-popover__trigger').trigger('click');
    const hint = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer .u-date-picker__range-hint');
      expect(element).not.toBeNull();
      return element!;
    });
    expect(hint.textContent?.trim()).toBe('最多 7 天');
    expect(hint.classList.contains('is-invalid')).toBe(true);
  });

  it('sheet 模式日历透传 cell 插槽', async () => {
    const wrapper = mount(UDatePicker, {
      props: { modelValue: '2026-06-15', placeholder: '选择日期', mobileMode: 'sheet' },
      attachTo: document.body,
      slots: {
        'sub-component-calendar-cell': (scope: { dayNumber: number }) =>
          h('span', { class: 'sheet-cell' }, String(scope.dayNumber)),
      },
    });
    await wrapper.find('.u-popover__trigger').trigger('click');
    await vi.waitFor(() => {
      expect(document.querySelector('.u-drawer .sheet-cell')).not.toBeNull();
    });
    expect(document.querySelectorAll('.u-drawer .sheet-cell').length).toBeGreaterThan(0);
  });

  it('sheet 模式单位列表支持翻页与选择确认', async () => {
    const wrapper = mountPicker({
      mobileMode: 'sheet',
      type: 'year',
      modelValue: new Date(2026, 5, 1),
    });
    await wrapper.find('.u-popover__trigger').trigger('click');
    const list = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer .u-unit-list');
      expect(element).not.toBeNull();
      return element!;
    });
    expect(list.querySelectorAll('.u-unit-list__item')).toHaveLength(12);
    const navs = list.querySelectorAll<HTMLElement>('.u-unit-list__nav');
    navs[0]?.click();
    await nextTick();
    const panel = wrapper.emitted('panelChange')?.at(-1)?.[0] as Date;
    expect(panel.getFullYear()).toBe(2004);
    const target = await vi.waitFor(() => {
      const element = [
        ...document.querySelectorAll<HTMLElement>('.u-drawer .u-unit-list__item'),
      ].find((item) => item.textContent?.trim() === '2008');
      expect(element).toBeTruthy();
      return element!;
    });
    target.click();
    await nextTick();
    const confirm = document.querySelector<HTMLElement>('[data-uilo-drawer-action="confirm"]');
    expect(confirm).not.toBeNull();
    confirm!.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getFullYear()).toBe(2008);
    expect(value.getMonth()).toBe(0);
  });

  it('sheet 模式月份列表渲染范围并提交区间选择', async () => {
    const wrapper = mountPicker({
      mobileMode: 'sheet',
      type: 'month',
      range: true,
      modelValue: [new Date(2026, 2, 1), new Date(2026, 7, 1)],
    });
    await wrapper.find('.u-popover__trigger').trigger('click');
    const list = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer .u-unit-list--month');
      expect(element).not.toBeNull();
      return element!;
    });
    expect(list.querySelectorAll('.u-unit-list__item')).toHaveLength(12);
    expect(list.querySelectorAll('.u-unit-list__item.is-in-range').length).toBeGreaterThan(0);
    expect(list.querySelectorAll('.u-unit-list__item.is-selected')).toHaveLength(2);
    document
      .querySelectorAll<HTMLElement>('.u-drawer .u-unit-list--month .u-unit-list__item')[6]
      ?.click();
    await nextTick();
    document
      .querySelectorAll<HTMLElement>('.u-drawer .u-unit-list--month .u-unit-list__item')[8]
      ?.click();
    await nextTick();
    const confirm = document.querySelector<HTMLElement>('[data-uilo-drawer-action="confirm"]');
    expect(confirm).not.toBeNull();
    confirm!.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as [Date, Date];
    expect(value[0].getMonth()).toBe(6);
    expect(value[0].getDate()).toBe(1);
    expect(value[1].getMonth()).toBe(8);
    expect(value[1].getDate()).toBe(1);
  });

  it('sheet 模式季度列表选中季度并确认', async () => {
    const wrapper = mountPicker({
      mobileMode: 'sheet',
      type: 'quarter',
      modelValue: new Date(2026, 5, 1),
    });
    await wrapper.find('.u-popover__trigger').trigger('click');
    const list = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('.u-drawer .u-unit-list--quarter');
      expect(element).not.toBeNull();
      return element!;
    });
    expect(list.querySelectorAll('.u-unit-list__item')).toHaveLength(4);
    expect(list.querySelector('.u-unit-list__item.is-selected')?.textContent?.trim()).toBe('4-6');
    list.querySelectorAll<HTMLElement>('.u-unit-list__item')[2]?.click();
    await nextTick();
    const confirm = document.querySelector<HTMLElement>('[data-uilo-drawer-action="confirm"]');
    expect(confirm).not.toBeNull();
    confirm!.click();
    await nextTick();
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date;
    expect(value.getMonth()).toBe(6);
    expect(value.getDate()).toBe(1);
  });

  it('UnitListPanel 非年份类型计算标题并提供翻页兜底', () => {
    const wrapper = mount(UnitListPanel, {
      props: { unit: 'month', anchor: new Date(2026, 5, 1) },
    });
    const vm = wrapper.vm as unknown as {
      pageTitle: string | { value: string };
      stepPage: (amount: number) => void;
    };
    const title = typeof vm.pageTitle === 'string' ? vm.pageTitle : vm.pageTitle.value;
    expect(title).toBe('2026');
    vm.stepPage(1);
    const next = wrapper.emitted('pageChange')?.at(-1)?.[0] as Date;
    expect(next.getFullYear()).toBe(2027);
    expect(next.getMonth()).toBe(0);
  });
});
