<script lang="ts">
import type {
  CalendarCellSlotProps,
  CalendarEmits,
  CalendarModelValue,
  CalendarProps,
  CalendarSlots,
  CalendarValue,
} from '@uilo/kit-calendar';
import type { DrawerEmits, DrawerExpose, MobileDrawerProps } from '@uilo/kit-drawer';
import type { PopoverEmits, PopoverExpose, PopoverProps, PopoverSlots } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';

/**
 * 日期选择器类型。
 * @en Date picker type.
 */
export type DatePickerType = 'date' | 'month' | 'year' | 'quarter';

/**
 * 日期选择器双向绑定值；范围模式为 `[start, end]`。
 * @en Date picker bound value; `[start, end]` in range mode.
 */
export type DatePickerModelValue =
  Date | string | null | [Date | string | null, Date | string | null];

/**
 * 日期选择器事件值；范围模式输出 `[start, end]`。
 * @en Date picker event value; range mode emits `[start, end]`.
 */
export type DatePickerValue = Date | [Date, Date | null] | null;

/**
 * 快捷选项；点击后立即应用。
 * @en Shortcut option; applied immediately on click.
 */
export interface DatePickerShortcut {
  /** 展示文案。 */
  label: string;
  /** 目标值，或返回目标值的函数。 */
  value: DatePickerValue | (() => DatePickerValue);
}

/**
 * 内部日历配置。
 * @en Internal calendar configuration.
 */
export interface DatePickerCalendarPart {
  /** 日历 props。 */
  props?: Partial<CalendarProps>;
  /** 日历事件。 */
  events?: EventHandlers<CalendarEmits>;
  /** 日历插槽。 */
  slots?: {
    /** 自定义日期格内容。 */
    cell?: CalendarSlots['cell'];
  };
}

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface DatePickerPopoverPart {
  /** popover props。 */
  props?: Partial<PopoverProps>;
  /** popover 事件。 */
  events?: EventHandlers<PopoverEmits>;
  /** popover 插槽。 */
  slots?: {
    /** 面板标题。 */
    title?: PopoverSlots['title'];
  };
}

/**
 * 内部抽屉配置。
 * @en Internal drawer configuration.
 */
export interface DatePickerDrawerPart {
  /** 抽屉 props。 */
  props?: Partial<MobileDrawerProps>;
  /** 抽屉事件。 */
  events?: EventHandlers<DrawerEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /** 内部气泡。 */
  popover?: DatePickerPopoverPart;
  /** 内部抽屉。 */
  drawer?: DatePickerDrawerPart;
  /** 内部日历。 */
  calendar?: DatePickerCalendarPart;
}

/** 日期选择器属性。 */
export interface Props {
  /**
   * 双向绑定值；接受 `Date` 或 ISO 字符串，变化时输出 `Date`。
   * @default null
   */
  modelValue?: DatePickerModelValue;
  /**
   * 选择类型。
   * @default 'date'
   */
  type?: DatePickerType;
  /**
   * 是否范围选择。
   * @default false
   */
  range?: boolean;
  /**
   * 范围模式只显示单个月份面板。
   * @en Show only one month panel in range mode.
   * @default false
   * @defaultEn false
   */
  singlePanel?: boolean;
  /**
   * 展示格式；默认按类型取值。
   * @default undefined
   */
  format?: string;
  /**
   * 占位文案。
   * @default ''
   */
  placeholder?: string;
  /**
   * 可选最早日期。
   * @default undefined
   */
  min?: Date | string | null;
  /**
   * 可选最晚日期。
   * @default undefined
   */
  max?: Date | string | null;
  /**
   * 自定义禁用规则。
   * @default undefined
   */
  disabledDate?: (date: Date) => boolean;
  /**
   * 周起始日，0 为周日、1 为周一。
   * @default 1
   */
  firstDayOfWeek?: 0 | 1;
  /**
   * 是否显示 ISO 周序号。
   * @default false
   */
  showWeekNumbers?: boolean;
  /**
   * 是否可输入日期文本；Enter 或失焦解析提交，非法输入回退并标记 aria-invalid。
   * @default false
   */
  editable?: boolean;
  /**
   * 快捷选项；点击后立即应用。
   * @default []
   */
  shortcuts?: DatePickerShortcut[];
  /**
   * 是否显示“回到今天”按钮。
   * @default false
   */
  showToday?: boolean;
  /**
   * 今天按钮文案；为空时只显示图标。
   * @default ''
   */
  todayLabel?: string;
  /**
   * 是否展示确认按钮；开启后选择写入草稿，确认后提交。
   * @default false
   */
  needConfirm?: boolean;
  /**
   * 范围最大天数；0 表示不限制。超出时禁止确认。
   * @default 0
   */
  maxRange?: number;
  /**
   * 范围模式起始侧标题。
   * @default ''
   */
  rangeStartLabel?: string;
  /**
   * 范围模式结束侧标题。
   * @default ''
   */
  rangeEndLabel?: string;
  /**
   * 范围限制提示文案。
   * @default ''
   */
  rangeHint?: string;
  /**
   * 是否可清除。
   * @default false
   */
  clearable?: boolean;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readOnly?: boolean;
  /**
   * 是否必填（ARIA）。
   * @default false
   */
  required?: boolean;
  /**
   * 错误态。
   * @default false
   */
  invalid?: boolean;
  /**
   * 尺寸档位。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 可访问名称。
   * @default ''
   */
  label?: string;
  /**
   * 关联可见标签的 id。
   * @default ''
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @default ''
   */
  ariaDescribedby?: string;
  /**
   * 原生 id。
   * @default ''
   */
  id?: string;
  /**
   * 浮层出现位置。
   * @default 'bottom'
   */
  placement?: 'bottom' | 'top';
  /**
   * 面板出现方式。
   * @default 'auto'
   */
  mobileMode?: 'auto' | 'popover' | 'sheet';
  /**
   * 内部组件配置。
   * @default {}
   */
  subComponents?: SubComponents;
}

/** 日期选择器事件。 */
export interface Emits {
  /** 绑定值变化。 */
  'update:modelValue': [value: DatePickerValue];
  /** 值确认变化。 */
  change: [value: DatePickerValue];
  /** 清空。 */
  clear: [];
  /** 面板显隐变化。 */
  visibleChange: [open: boolean];
  /**
   * 展示月份变化。
   * @en Visible month changed.
   */
  panelChange: [month: Date];
}

/**
 * 日期选择器插槽。
 * @en Date picker slots.
 */
export interface Slots {
  /**
   * 透传内部气泡标题插槽。
   * @en Forward the internal popover title slot.
   */
  'sub-component-popover-title'?: () => unknown;
  /**
   * 透传内部日历日期格插槽。
   * @en Forward the internal calendar date cell slot.
   */
  'sub-component-calendar-cell'?: (props: CalendarCellSlotProps) => unknown;
}

/** 日期选择器暴露。 */
export interface Expose {
  /** 触发器根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: {
    popover: PopoverExpose | null;
    drawer: DrawerExpose | null;
  };
  /** 聚焦触发器。 */
  focus: () => void;
  /** 打开面板。 */
  open: () => void;
  /** 关闭面板。 */
  close: () => void;
  /** 清空值。 */
  clear: () => void;
}
</script>

<script setup lang="ts">
import {
  UCalendar,
  addMonths,
  formatDate,
  parseDate,
  startOfDay,
  startOfMonth,
} from '@uilo/kit-calendar';
import { useComponentProps, useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UDrawerActions, UDrawerMobile, useMobileDrawer } from '@uilo/kit-drawer';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, ref, watch } from 'vue';

import UnitGridPanel from './UnitGridPanel.vue';
import UnitListPanel from './UnitListPanel.vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: null,
  type: 'date',
  range: false,
  singlePanel: false,
  format: undefined,
  placeholder: '',
  min: undefined,
  max: undefined,
  disabledDate: undefined,
  firstDayOfWeek: 1,
  showWeekNumbers: false,
  editable: false,
  shortcuts: () => [],
  showToday: false,
  todayLabel: '',
  needConfirm: false,
  maxRange: 0,
  rangeStartLabel: '',
  rangeEndLabel: '',
  rangeHint: '',
  clearable: false,
  disabled: false,
  readOnly: false,
  required: false,
  invalid: false,
  size: 'md',
  label: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  id: '',
  placement: 'bottom',
  mobileMode: undefined,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UDatePicker', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UDatePicker');
defineOptions({ inheritAttrs: false });
defineSlots<Slots>();

const { locale } = useUiloLocale();

const open = ref(false);
const anchor = ref(new Date());
const rootEl = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLInputElement | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const drawerRef = ref<DrawerExpose | null>(null);
const panelId = useId('u-date-picker-panel');

const { isSheet, sheetOpen, popoverOpen } = useMobileDrawer({
  open: () => open.value,
  mode: () => props.mobileMode,
});

const resolvedFormat = computed(() => {
  if (props.format) return props.format;
  if (props.type === 'month') return 'yyyy-MM';
  if (props.type === 'year') return 'yyyy';
  if (props.type === 'quarter') return 'yyyy Q';
  return 'yyyy-MM-dd';
});

const startValue = computed(() => {
  const value = props.modelValue;
  return parseDate(Array.isArray(value) ? value[0] : value);
});
const endValue = computed(() => {
  const value = props.modelValue;
  return Array.isArray(value) ? parseDate(value[1]) : null;
});

const displayText = computed(() => {
  if (props.range) {
    const start = formatDate(startValue.value, resolvedFormat.value);
    const end = formatDate(endValue.value, resolvedFormat.value);
    if (start && end) return `${start} ~ ${end}`;
    return start;
  }
  return formatDate(startValue.value, resolvedFormat.value);
});

const hasValue = computed(() => Boolean(startValue.value));

const draftStart = ref<Date | null>(startValue.value);
const draftEnd = ref<Date | null>(endValue.value);
const panelAnchor = ref(startOfMonth(anchor.value));
const inputInvalid = ref(false);

const usesDraft = computed(() => props.needConfirm || isSheet.value);
const inputReadonly = computed(() => !props.editable || isSheet.value);

const rangeExceeded = computed(() => {
  if (!props.range || props.maxRange <= 0) return false;
  const start = draftStart.value;
  const end = draftEnd.value;
  if (!start || !end) return false;
  const startDay = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const endDay = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.abs(endDay - startDay) / 86_400_000 > props.maxRange;
});

const canConfirm = computed(
  () =>
    Boolean(draftStart.value) && !rangeExceeded.value && (!props.range || Boolean(draftEnd.value)),
);

const calendarModel = computed<CalendarModelValue>(() => {
  if (props.range) return [draftStart.value, draftEnd.value];
  return draftStart.value;
});

const resetDraft = (): void => {
  draftStart.value = startValue.value;
  draftEnd.value = endValue.value;
  inputInvalid.value = false;
};

const emitValue = (value: DatePickerValue): void => {
  emit('update:modelValue', value);
  emit('change', value);
};

const currentDraftValue = (): DatePickerValue =>
  props.range
    ? ([draftStart.value, draftEnd.value] as [Date, Date | null])
    : (draftStart.value as Date | null);

const commitDraft = (): void => {
  if (!canConfirm.value || props.readOnly) return;
  emitValue(currentDraftValue());
  closePanel();
};

const normalizeUnitDate = (date: Date): Date => {
  if (props.type === 'month') return startOfMonth(date);
  if (props.type === 'year') return new Date(date.getFullYear(), 0, 1);
  if (props.type === 'quarter')
    return new Date(date.getFullYear(), Math.floor(date.getMonth() / 3) * 3, 1);
  return date;
};

const normalizePickerDate = (date: Date | null): Date | null => {
  if (!date) return null;
  if (props.type === 'date') return startOfDay(date);
  return startOfMonth(normalizeUnitDate(date));
};

const onCalendarValue = (value: CalendarValue): void => {
  if (props.type !== 'date' || props.readOnly) return;
  if (props.range) {
    const next = value as [Date, Date | null];
    draftStart.value = next[0] ?? null;
    draftEnd.value = next[1] ?? null;
  } else {
    draftStart.value = (value as Date | null) ?? null;
    draftEnd.value = null;
  }
  inputInvalid.value = false;
  if (rangeExceeded.value) return;
  if (!usesDraft.value) {
    emitValue(currentDraftValue());
    if (!props.range || draftEnd.value) closePanel();
  }
};

const onUnitSelect = (date: Date): void => {
  if (props.readOnly) return;
  const next = startOfMonth(normalizeUnitDate(date));
  if (!props.range) {
    draftStart.value = next;
    draftEnd.value = null;
  } else if (!draftStart.value || draftEnd.value) {
    draftStart.value = next;
    draftEnd.value = null;
  } else if (next.getTime() < draftStart.value.getTime()) {
    draftEnd.value = draftStart.value;
    draftStart.value = next;
  } else {
    draftEnd.value = next;
  }
  inputInvalid.value = false;
  if (rangeExceeded.value) return;
  if (!usesDraft.value) {
    emitValue(currentDraftValue());
    if (!props.range || draftEnd.value) closePanel();
  }
};

const onPanelChange = (date: Date): void => {
  anchor.value = date;
  panelAnchor.value = startOfMonth(date);
  emit('panelChange', panelAnchor.value);
};

const onTrailingPanelChange = (date: Date): void => {
  panelAnchor.value = startOfMonth(addMonths(date, -1));
  emit('panelChange', panelAnchor.value);
};

const today = startOfDay(new Date());

const normalizeShortcutValue = (value: DatePickerValue): DatePickerValue => {
  if (Array.isArray(value)) {
    return [parseDate(value[0]) as Date, parseDate(value[1]) ?? null];
  }
  return parseDate(value);
};

const applyShortcut = (shortcut: DatePickerShortcut): void => {
  if (props.disabled || props.readOnly) return;
  const resolved = typeof shortcut.value === 'function' ? shortcut.value() : shortcut.value;
  const normalized = normalizeShortcutValue(resolved);
  if (Array.isArray(normalized)) {
    draftStart.value = normalizePickerDate(normalized[0]);
    draftEnd.value = normalizePickerDate(normalized[1]);
  } else {
    draftStart.value = normalizePickerDate(normalized);
    draftEnd.value = null;
  }
  inputInvalid.value = false;
  if (rangeExceeded.value) return;
  emitValue(currentDraftValue());
  closePanel();
};

const applyToday = (): void => {
  if (props.disabled || props.readOnly) return;
  const normalizedToday = normalizePickerDate(today) ?? today;
  draftStart.value = normalizedToday;
  draftEnd.value = null;
  inputInvalid.value = false;
  if (props.range) {
    if (!usesDraft.value) emitValue([normalizedToday, null]);
    return;
  }
  if (!usesDraft.value) {
    emitValue(normalizedToday);
    closePanel();
  }
};

const FORMAT_TOKENS: Record<string, string> = {
  yyyy: '(\\d{4})',
  MM: '(\\d{1,2})',
  dd: '(\\d{1,2})',
  Q: '(\\d{1,2})',
};

const buildFormatMatcher = (pattern: string) => {
  const tokens: string[] = [];
  const source = pattern.replace(/yyyy|MM|dd|Q/g, (token) => {
    tokens.push(token);
    return FORMAT_TOKENS[token] ?? token;
  });
  return { tokens, regex: new RegExp(`^${source}$`) };
};

const isValidMonth = (month: number): boolean => month >= 0 && month <= 11;

const isValidQuarter = (quarter: number | undefined): boolean =>
  quarter === undefined || (quarter >= 1 && quarter <= 4);

const buildDay = (year: number, month: number, day: number): Date | null => {
  const date = new Date(year, month, day);
  const validDay = date.getFullYear() === year && date.getMonth() === month;
  return validDay && date.getDate() === day ? date : null;
};

const parseFormatted = (text: string, pattern: string): Date | null => {
  const { tokens, regex } = buildFormatMatcher(pattern);
  const matched = regex.exec(text.trim());
  if (!matched) return null;
  const values: Record<string, number> = {};
  tokens.forEach((token, index) => {
    values[token] = Number(matched[index + 1]);
  });
  const year = values.yyyy;
  if (!year) return null;
  const month = values.Q ? (values.Q - 1) * 3 : (values.MM ?? 1) - 1;
  if (!isValidMonth(month) || !isValidQuarter(values.Q)) return null;
  return buildDay(year, month, values.dd ?? 1);
};

const parseInputText = (text: string): DatePickerValue | null => {
  if (props.range) {
    const [startText, endText] = text.split('~').map((part) => part.trim());
    if (!startText || !endText) return null;
    const start = parseFormatted(startText, resolvedFormat.value);
    const end = parseFormatted(endText, resolvedFormat.value);
    return start && end ? [start, end] : null;
  }
  return parseFormatted(text, resolvedFormat.value);
};

const commitText = (): void => {
  const element = inputEl.value;
  if (!element) return;
  const parsed = parseInputText(element.value);
  if (!parsed) {
    inputInvalid.value = true;
    element.value = displayText.value;
    return;
  }
  const normalized = normalizeShortcutValue(parsed);
  if (Array.isArray(normalized)) {
    draftStart.value = normalizePickerDate(normalized[0]);
    draftEnd.value = normalizePickerDate(normalized[1]);
  } else {
    draftStart.value = normalizePickerDate(normalized);
    draftEnd.value = null;
  }
  inputInvalid.value = false;
  if (rangeExceeded.value) {
    inputInvalid.value = true;
    return;
  }
  emitValue(currentDraftValue());
  closePanel();
};

const onInputBlur = (): void => {
  if (!props.editable || isSheet.value) return;
  const element = inputEl.value;
  if (!element) return;
  const before = element.value;
  if (before === displayText.value) return;
  commitText();
  if (inputInvalid.value && element.value === before) element.value = displayText.value;
};

const setOpen = (value: boolean): void => {
  if (props.disabled) return;
  open.value = value;
};

watch(isSheet, (value) => {
  if (value) open.value = false;
});

watch(
  () => props.modelValue,
  () => {
    const start = startValue.value;
    if (start) {
      anchor.value = start;
      panelAnchor.value = startOfMonth(start);
    }
    if (!open.value) resetDraft();
  },
  { immediate: true, deep: true },
);

const onOpenChange = (value: boolean): void => {
  if (props.disabled) return;
  open.value = value;
};

watch(open, (value, previous) => {
  emit('visibleChange', value);
  if (value) resetDraft();
  if (!value && previous) void nextTick(() => inputEl.value?.focus());
});

const clear = (): void => {
  if (props.disabled) return;
  emitValue(null);
  emit('clear');
  void nextTick(() => inputEl.value?.focus());
};

const closePanel = (): void => {
  open.value = false;
};

const isPanelOpenKey = (event: KeyboardEvent): boolean =>
  event.key === 'ArrowDown' || event.key === 'Enter' || (event.key === ' ' && !props.editable);

const onTriggerKeydown = (event: KeyboardEvent): void => {
  if (props.disabled) return;
  if (props.editable && !isSheet.value && event.key === 'Enter') {
    event.preventDefault();
    commitText();
    return;
  }
  if (isPanelOpenKey(event)) {
    event.preventDefault();
    open.value = true;
    return;
  }
  if (event.key === 'Escape' && open.value) {
    event.preventDefault();
    closePanel();
    return;
  }
  if ((event.key === 'Backspace' || event.key === 'Delete') && props.clearable) {
    clear();
  }
};

const calendarProps = computed<Partial<CalendarProps>>(() =>
  mergeSubProps(props.subComponents?.calendar?.props ?? {}, {
    modelValue: calendarModel.value,
    mode: props.range ? 'range' : 'single',
    min: props.min,
    max: props.max,
    disabledDate: props.disabledDate,
    firstDayOfWeek: props.firstDayOfWeek,
    showWeekNumbers: props.subComponents?.calendar?.props?.showWeekNumbers ?? props.showWeekNumbers,
    disabled: props.disabled,
    readOnly: props.readOnly,
    label: props.label,
  }),
);
const leadingMonth = computed(() => panelAnchor.value);
const trailingMonth = computed(() => addMonths(panelAnchor.value, 1));
const showRangeMonths = computed(() => props.range && props.type === 'date' && !props.singlePanel);
const calendarEvents = computed(() =>
  mergeSubEvents(props.subComponents?.calendar?.events, {
    'update:modelValue': onCalendarValue,
    panelChange: onPanelChange,
  }),
);
const trailingCalendarEvents = computed(() =>
  mergeSubEvents(props.subComponents?.calendar?.events, {
    'update:modelValue': onCalendarValue,
    panelChange: onTrailingPanelChange,
  }),
);
const rangePanelStyle: Record<string, string> = {
  width: 'min(var(--uilo-size-640), calc(100vw - var(--uilo-space-8)))',
  maxWidth: 'calc(100vw - var(--uilo-space-8))',
};

const singlePanelStyle: Record<string, string> = {
  width: 'min(var(--uilo-size-320), calc(100vw - var(--uilo-space-8)))',
  maxWidth: 'calc(100vw - var(--uilo-space-8))',
};
const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props ?? {}, {
    open: popoverOpen.value,
    placement: props.placement,
    trigger: 'click',
    label: props.label || props.placeholder,
    panelStyle: showRangeMonths.value ? rangePanelStyle : singlePanelStyle,
  }),
);
const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': onOpenChange,
  }),
);
const popoverTitleSlot = computed(() => props.subComponents?.popover?.slots?.title);
const calendarCellSlot = computed(() => props.subComponents?.calendar?.slots?.cell);
const drawerProps = computed<MobileDrawerProps>(
  () =>
    mergeSubProps(props.subComponents?.drawer?.props ?? {}, {
      open: sheetOpen.value,
      title: props.label || props.placeholder,
    }) as MobileDrawerProps,
);
const drawerEvents = computed(() =>
  mergeSubEvents(props.subComponents?.drawer?.events, {
    'update:open': onOpenChange,
  }),
);

const exposed: Expose = {
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { popover: popoverRef.value, drawer: drawerRef.value };
  },
  focus: () => inputEl.value?.focus(),
  open: () => setOpen(true),
  close: closePanel,
  clear,
};
defineExpose(exposed);
</script>

<template>
  <div ref="rootEl" class="u-date-picker__host" v-bind="$attrs">
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <div
        class="u-date-picker"
        :class="[
          `u-date-picker--${resolvedSize}`,
          {
            'is-disabled': disabled,
            'is-readonly': readOnly,
            'is-invalid': invalid || inputInvalid,
            'is-open': open,
            'is-range': range,
          },
        ]"
      >
        <input
          :id="id || undefined"
          ref="inputEl"
          class="u-date-picker__input"
          type="text"
          :readonly="inputReadonly"
          role="combobox"
          autocomplete="off"
          :value="displayText"
          :placeholder="placeholder"
          :aria-label="label || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-expanded="open"
          :aria-controls="panelId"
          :aria-haspopup="'dialog'"
          :aria-invalid="invalid || inputInvalid ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          :aria-disabled="disabled ? 'true' : undefined"
          :aria-readonly="inputReadonly ? 'true' : undefined"
          @keydown="onTriggerKeydown"
          @blur="onInputBlur"
        />
        <button
          v-if="clearable && hasValue && !disabled && !readOnly"
          type="button"
          class="u-date-picker__clear"
          :aria-label="locale.common.clear"
          @click.stop="clear"
        >
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <span class="u-date-picker__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18" />
            <path d="M8 3v4" />
            <path d="M16 3v4" />
          </svg>
        </span>
      </div>

      <template v-if="$slots['sub-component-popover-title']" #title>
        <slot name="sub-component-popover-title" />
      </template>
      <template v-else-if="popoverTitleSlot" #title>
        <component :is="popoverTitleSlot" />
      </template>

      <template #content>
        <div :id="panelId" class="u-date-picker__panel">
          <div v-if="shortcuts.length" class="u-date-picker__shortcuts">
            <button
              v-for="shortcut in shortcuts"
              :key="shortcut.label"
              type="button"
              class="u-date-picker__shortcut"
              @click="applyShortcut(shortcut)"
            >
              {{ shortcut.label }}
            </button>
          </div>

          <div
            v-if="type === 'date'"
            class="u-date-picker__months"
            :class="{ 'is-range': showRangeMonths }"
          >
            <div class="u-date-picker__month">
              <UCalendar
                v-bind="calendarProps"
                :month="showRangeMonths ? leadingMonth : undefined"
                v-on="calendarEvents"
              >
                <template #cell="scope">
                  <slot
                    v-if="$slots['sub-component-calendar-cell']"
                    name="sub-component-calendar-cell"
                    v-bind="scope"
                  />
                  <component :is="calendarCellSlot" v-else-if="calendarCellSlot" v-bind="scope" />
                  <template v-else>{{ scope.dayNumber }}</template>
                </template>
              </UCalendar>
            </div>
            <div v-if="showRangeMonths" class="u-date-picker__month u-date-picker__month--trailing">
              <UCalendar
                v-bind="calendarProps"
                :month="trailingMonth"
                v-on="trailingCalendarEvents"
              >
                <template #cell="scope">
                  <slot
                    v-if="$slots['sub-component-calendar-cell']"
                    name="sub-component-calendar-cell"
                    v-bind="scope"
                  />
                  <component :is="calendarCellSlot" v-else-if="calendarCellSlot" v-bind="scope" />
                  <template v-else>{{ scope.dayNumber }}</template>
                </template>
              </UCalendar>
            </div>
          </div>

          <UnitGridPanel
            v-else
            :unit="type"
            :anchor="anchor"
            :start="draftStart"
            :end="draftEnd"
            :min="min"
            :max="max"
            :mode="range ? 'range' : 'single'"
            :disabled-date="disabledDate"
            :disabled="disabled"
            :label="label"
            @select="onUnitSelect"
            @page-change="onPanelChange"
          />

          <p
            v-if="range && rangeHint"
            class="u-date-picker__range-hint"
            :class="{ 'is-invalid': rangeExceeded }"
          >
            {{ rangeHint }}
          </p>

          <div class="u-date-picker__footer">
            <button
              v-if="showToday"
              type="button"
              class="u-date-picker__today"
              :aria-label="todayLabel || label || undefined"
              @click="applyToday"
            >
              <span v-if="todayLabel">{{ todayLabel }}</span>
              <span v-else class="u-date-picker__today-dot" aria-hidden="true" />
            </button>
            <div v-if="needConfirm" class="u-date-picker__footer-actions">
              <button type="button" class="u-date-picker__action" @click="closePanel">
                {{ locale.common.cancel }}
              </button>
              <button
                type="button"
                class="u-date-picker__action u-date-picker__action--primary"
                :disabled="!canConfirm"
                @click="commitDraft"
              >
                {{ locale.common.confirm }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </UPopover>

    <UDrawerMobile v-if="isSheet" ref="drawerRef" v-bind="drawerProps" v-on="drawerEvents">
      <div :id="panelId" class="u-date-picker__panel">
        <div v-if="range" class="u-date-picker__range-summary">
          <div class="u-date-picker__range-segment">
            <span class="u-date-picker__range-label">{{ rangeStartLabel }}</span>
            <span class="u-date-picker__range-value">
              {{ formatDate(draftStart, resolvedFormat) }}
            </span>
          </div>
          <span class="u-date-picker__range-separator" aria-hidden="true">~</span>
          <div class="u-date-picker__range-segment">
            <span class="u-date-picker__range-label">{{ rangeEndLabel }}</span>
            <span class="u-date-picker__range-value">{{
              formatDate(draftEnd, resolvedFormat)
            }}</span>
          </div>
        </div>
        <p
          v-if="range && rangeHint"
          class="u-date-picker__range-hint"
          :class="{ 'is-invalid': rangeExceeded }"
        >
          {{ rangeHint }}
        </p>

        <UCalendar v-if="type === 'date'" v-bind="calendarProps" v-on="calendarEvents">
          <template #cell="scope">
            <slot
              v-if="$slots['sub-component-calendar-cell']"
              name="sub-component-calendar-cell"
              v-bind="scope"
            />
            <component :is="calendarCellSlot" v-else-if="calendarCellSlot" v-bind="scope" />
            <template v-else>{{ scope.dayNumber }}</template>
          </template>
        </UCalendar>
        <UnitListPanel
          v-else
          :unit="type"
          :anchor="anchor"
          :start="draftStart"
          :end="draftEnd"
          :min="min"
          :max="max"
          :mode="range ? 'range' : 'single'"
          :disabled-date="disabledDate"
          :disabled="disabled"
          :label="label"
          @select="onUnitSelect"
          @page-change="onPanelChange"
        />
      </div>
      <template #footer>
        <UDrawerActions
          show-confirm
          :confirm-disabled="!canConfirm"
          @cancel="closePanel"
          @confirm="commitDraft"
        />
      </template>
    </UDrawerMobile>
  </div>
</template>

<style scoped>
.u-date-picker__host {
  width: 100%;
  min-width: 0;
}

.u-date-picker__host :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-date-picker {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: text;
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-date-picker:focus-within,
.u-date-picker.is-open {
  border-color: var(--uilo-color-border-strong);
}

.u-date-picker.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-date-picker.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
  opacity: 0.7;
}

.u-date-picker--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
}

.u-date-picker--md {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
}

.u-date-picker--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
}

.u-date-picker__input {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: inherit;
  font: inherit;
  font-size: var(--uilo-font-size-input-md);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-date-picker--sm .u-date-picker__input {
  font-size: var(--uilo-font-size-input-sm);
}

.u-date-picker--lg .u-date-picker__input {
  font-size: var(--uilo-font-size-input-lg);
}

.u-date-picker__input::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-date-picker__input:focus,
.u-date-picker__input:focus-visible {
  outline-style: none;
}

.u-date-picker__clear {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-24);
  height: var(--uilo-size-24);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
}

.u-date-picker__clear svg {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-date-picker__clear path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.u-date-picker__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-muted);
  pointer-events: none;
}

.u-date-picker__icon svg {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-date-picker__icon rect,
.u-date-picker__icon path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.u-date-picker__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-date-picker__shortcuts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-date-picker__shortcut {
  min-height: var(--uilo-size-32);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-12);
}

.u-date-picker__months {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--uilo-space-4);
  min-width: 0;
  container-type: inline-size;
  container-name: u-date-picker-months;
}

.u-date-picker__months.is-range {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.u-date-picker__month {
  min-width: 0;
}

.u-date-picker__month--trailing {
  display: none;
}

@container u-date-picker-months (width < 480px) {
  .u-date-picker__months.is-range {
    grid-template-columns: minmax(0, 1fr);
  }
}

@container u-date-picker-months (width >= 480px) {
  .u-date-picker__month--trailing {
    display: block;
  }
}

.u-date-picker__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-date-picker__footer-actions {
  display: flex;
  gap: var(--uilo-space-2);
  margin-inline-start: auto;
}

.u-date-picker__today {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: max(var(--uilo-size-32), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-13);
}

.u-date-picker__today-dot {
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border: var(--uilo-border-width-hairline) solid currentcolor;
  border-radius: var(--uilo-radius-full);
}

.u-date-picker__sheet-actions {
  display: flex;
  justify-content: space-between;
  gap: var(--uilo-space-2);
}

.u-date-picker__range-summary {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-date-picker__range-segment {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
  padding: var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
}

.u-date-picker__range-label {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-date-picker__range-value {
  min-width: 0;
  overflow: hidden;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-16);
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-date-picker__range-separator {
  color: var(--uilo-color-text-muted);
}

.u-date-picker__range-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-date-picker__range-hint.is-invalid {
  color: var(--uilo-color-state-danger);
}

.u-date-picker__action {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

.u-date-picker__action--primary {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-date-picker__action:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

@media (hover: hover) and (pointer: fine) {
  .u-date-picker:not(.is-disabled, .is-open):hover {
    border-color: var(--uilo-color-border-strong);
  }

  .u-date-picker__clear:hover,
  .u-date-picker__action:not(:disabled, .u-date-picker__action--primary):hover,
  .u-date-picker__shortcut:hover,
  .u-date-picker__today:hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-date-picker__input {
    font-size: var(--uilo-font-size-16);
  }

  .u-date-picker__clear {
    width: var(--uilo-size-44);
    height: var(--uilo-size-44);
  }

  .u-date-picker__shortcut,
  .u-date-picker__today,
  .u-date-picker__action {
    min-height: var(--uilo-size-44);
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-date-picker__input) {
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] .u-date-picker__clear) {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
}

:global(html[data-uilo-touch] .u-date-picker__shortcut),
:global(html[data-uilo-touch] .u-date-picker__today) {
  min-height: var(--uilo-size-44);
  font-size: var(--uilo-font-size-16);
}
</style>
