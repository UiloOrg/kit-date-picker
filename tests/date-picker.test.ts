import { enableAutoUnmount, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { h, nextTick } from 'vue';

import UDatePicker from '../src/UDatePicker.vue';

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
});
