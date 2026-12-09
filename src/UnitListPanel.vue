<script lang="ts">
/**
 * 单位列表类型：月、年、季度。
 * @en Unit list type: month, year, quarter.
 */
export type UnitListType = 'month' | 'year' | 'quarter';

/**
 * 单位列表属性。
 * @en Unit list props.
 */
export interface Props {
  /** 列表类型。 */
  unit: UnitListType;
  /**
   * 受控参照日期。
   * @default undefined
   */
  anchor?: Date | string | null;
  /**
   * 已选起始值。
   * @default null
   */
  start?: Date | string | null;
  /**
   * 已选结束值。
   * @default null
   */
  end?: Date | string | null;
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
   * 选择模式。
   * @default 'single'
   */
  mode?: 'single' | 'range';
  /**
   * 自定义禁用规则。
   * @default undefined
   */
  disabledDate?: (date: Date) => boolean;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 可访问名称。
   * @default ''
   */
  label?: string;
}

/** 单位列表事件。 */
export interface Emits {
  /** 选中某个单位。 */
  select: [date: Date];
  /** 展示页变化。 */
  pageChange: [anchor: Date];
}

/** 单位列表项。 */
export interface UnitListItem {
  /** 单位起始日期。 */
  date: Date;
  /** 展示文本。 */
  label: string;
  /** 是否禁用。 */
  disabled: boolean;
  /** 是否选中。 */
  selected: boolean;
  /** 是否在已选范围内。 */
  inRange: boolean;
}
</script>

<script setup lang="ts">
import { isSameMonth, isSameYear, parseDate, startOfMonth, startOfDay } from '@uilo/kit-calendar';
import { useUiloLocale } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  anchor: undefined,
  start: null,
  end: null,
  min: undefined,
  max: undefined,
  mode: 'single',
  disabledDate: undefined,
  disabled: false,
  label: '',
});
const emit = defineEmits<Emits>();
const props = rawProps;
const { localeName } = useUiloLocale();

const anchorDate = computed(() => parseDate(props.anchor) ?? parseDate(props.start) ?? new Date());
const pageYear = ref(Math.floor(anchorDate.value.getFullYear() / 12) * 12);

watch(anchorDate, (value) => {
  pageYear.value = Math.floor(value.getFullYear() / 12) * 12;
});

const startDate = computed(() => parseDate(props.start));
const endDate = computed(() => parseDate(props.end));
const monthFormatter = new Intl.DateTimeFormat(localeName.value, { month: 'long' });

const inRange = (date: Date): boolean =>
  Boolean(
    props.mode === 'range' &&
    startDate.value &&
    endDate.value &&
    date.getTime() >= startDate.value.getTime() &&
    date.getTime() <= endDate.value.getTime(),
  );

const sameUnit = (left: Date, right: Date | null): boolean => {
  if (!right) return false;
  if (props.unit === 'month') return isSameMonth(left, right);
  if (props.unit === 'year') return isSameYear(left, right);
  return (
    left.getFullYear() === right.getFullYear() &&
    Math.floor(left.getMonth() / 3) === Math.floor(right.getMonth() / 3)
  );
};

const isDisabled = (date: Date): boolean => {
  if (props.disabled) return true;
  const min = parseDate(props.min);
  const max = parseDate(props.max);
  const day = startOfDay(date).getTime();
  if (min && day < startOfDay(min).getTime()) return true;
  if (max && day > startOfDay(max).getTime()) return true;
  return props.disabledDate ? props.disabledDate(date) : false;
};

const makeItem = (date: Date, label: string): UnitListItem => ({
  date,
  label,
  disabled: isDisabled(date),
  selected: sameUnit(date, startDate.value) || sameUnit(date, endDate.value),
  inRange: inRange(date),
});

const items = computed<UnitListItem[]>(() => {
  const year = anchorDate.value.getFullYear();
  if (props.unit === 'year') {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(pageYear.value + index, 0, 1);
      return makeItem(date, String(date.getFullYear()));
    });
  }
  if (props.unit === 'month') {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(year, index, 1);
      return makeItem(date, monthFormatter.format(date));
    });
  }
  return Array.from({ length: 4 }, (_, index) => {
    const startMonth = index * 3 + 1;
    return makeItem(new Date(year, index * 3, 1), `${startMonth}-${startMonth + 2}`);
  });
});

const pageTitle = computed(() =>
  props.unit === 'year'
    ? `${pageYear.value}–${pageYear.value + 11}`
    : String(anchorDate.value.getFullYear()),
);

const selectItem = (item: UnitListItem): void => {
  if (props.disabled || item.disabled) return;
  emit('select', startOfMonth(item.date));
};

const stepPage = (amount: number): void => {
  if (props.unit === 'year') {
    pageYear.value += amount * 12;
    emit('pageChange', new Date(pageYear.value, 0, 1));
    return;
  }
  const next = new Date(anchorDate.value.getFullYear() + amount, 0, 1);
  emit('pageChange', next);
};
</script>

<template>
  <div class="u-unit-list" :class="`u-unit-list--${unit}`">
    <div v-if="unit === 'year'" class="u-unit-list__header">
      <button type="button" class="u-unit-list__nav" :aria-label="pageTitle" @click="stepPage(-1)">
        <svg viewBox="0 0 24 24" focusable="false"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <span class="u-unit-list__title" aria-live="polite">{{ pageTitle }}</span>
      <button type="button" class="u-unit-list__nav" :aria-label="pageTitle" @click="stepPage(1)">
        <svg viewBox="0 0 24 24" focusable="false"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </div>

    <div class="u-unit-list__body" role="listbox" :aria-label="label || undefined">
      <button
        v-for="item in items"
        :key="item.date.getTime()"
        type="button"
        class="u-unit-list__item"
        :class="{
          'is-selected': item.selected,
          'is-in-range': item.inRange,
          'is-disabled': item.disabled,
        }"
        role="option"
        :aria-selected="item.selected ? 'true' : 'false'"
        :aria-disabled="item.disabled ? 'true' : undefined"
        :disabled="item.disabled"
        @click="selectItem(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.u-unit-list {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
}

.u-unit-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-2);
}

.u-unit-list__title {
  flex: 1;
  min-width: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
  text-align: center;
}

.u-unit-list__nav {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-32);
  height: var(--uilo-size-32);
  padding: 0;
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
}

.u-unit-list__nav svg {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-unit-list__nav path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}


.u-unit-list__body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-pixel-offset);
  box-sizing: border-box;
  min-width: 0;
  max-height: var(--uilo-size-320);
  padding: var(--uilo-space-1);
  overflow-y: auto;
  overscroll-behavior: contain;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.u-unit-list__item {
  flex: none;
  min-width: 0;
  min-height: var(--uilo-size-32);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
  text-align: start;
}

.u-unit-list__item.is-in-range {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.u-unit-list__item.is-selected {
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-weight: var(--uilo-font-weight-medium);
}

.u-unit-list__item.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

@media (hover: hover) and (pointer: fine) {
  .u-unit-list__nav:hover {
    border-color: var(--uilo-color-border-default);
    background: var(--uilo-color-bg-subtle);
  }

  .u-unit-list__item:not(.is-disabled, .is-selected):hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-unit-list__nav {
    width: var(--uilo-size-44);
    height: var(--uilo-size-44);
  }

  .u-unit-list__item {
    min-height: var(--uilo-size-44);
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-unit-list__nav) {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
}

:global(html[data-uilo-touch] .u-unit-list__item) {
  min-height: var(--uilo-size-44);
  font-size: var(--uilo-font-size-16);
}
</style>
