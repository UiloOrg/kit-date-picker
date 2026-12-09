<script lang="ts">
/**
 * 单位网格类型：月、年、季度。
 * @en Unit grid type: month, year or quarter.
 */
export type UnitGridType = 'month' | 'year' | 'quarter';

/** 单位网格属性。 */
export interface Props {
  /** 网格类型。 */
  unit: UnitGridType;
  /**
   * 受控参照日期，决定展示页。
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

/** 单位网格事件。 */
export interface Emits {
  /** 选中某个单位。 */
  select: [date: Date];
  /** 展示页变化。 */
  pageChange: [anchor: Date];
}

/** 单位网格单元格。 */
export interface UnitCell {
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
import { formatDate, isSameMonth, isSameYear, parseDate, startOfMonth } from '@uilo/kit-calendar';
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
const pageYear = computed(() => {
  const year = anchorDate.value.getFullYear();
  return props.unit === 'year' ? Math.floor(year / 10) * 10 : year;
});

const startDate = computed(() => parseDate(props.start));
const endDate = computed(() => parseDate(props.end));

const monthFormatter = new Intl.DateTimeFormat(localeName.value, { month: 'short' });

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
  if (min && date.getTime() < min.getTime()) return true;
  if (max && date.getTime() > max.getTime()) return true;
  return props.disabledDate ? props.disabledDate(date) : false;
};

const makeCell = (date: Date, label: string): UnitCell => ({
  date,
  label,
  disabled: isDisabled(date),
  selected: sameUnit(date, startDate.value) || sameUnit(date, endDate.value),
  inRange: inRange(date),
});

const cells = computed<UnitCell[]>(() => {
  const year = pageYear.value;
  if (props.unit === 'year') {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(year + index, 0, 1);
      return makeCell(date, String(date.getFullYear()));
    });
  }
  if (props.unit === 'month') {
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(year, index, 1);
      return makeCell(date, monthFormatter.format(date));
    });
  }
  return Array.from({ length: 4 }, (_, index) => {
    const startMonth = index * 3 + 1;
    return makeCell(new Date(year, index * 3, 1), `${startMonth}-${startMonth + 2}`);
  });
});

const rowCount = computed(() => Math.ceil(cells.value.length / 4));

const pageTitle = computed(() =>
  props.unit === 'year' ? `${pageYear.value}–${pageYear.value + 11}` : String(pageYear.value),
);

const focusIndex = ref(0);
watch(
  cells,
  (value) => {
    const selectedIndex = value.findIndex((cell) => cell.selected);
    focusIndex.value = selectedIndex >= 0 ? selectedIndex : 0;
  },
  { immediate: true },
);

const applyPage = (amount: number): void => {
  const current = parseDate(props.anchor) ?? anchorDate.value;
  const next =
    props.unit === 'year'
      ? new Date(current.getFullYear() + amount * 10, 0, 1)
      : new Date(current.getFullYear() + amount, 0, 1);
  emit('pageChange', next);
};

const selectCell = (cell: UnitCell): void => {
  if (cell.disabled || props.disabled) return;
  emit('select', startOfMonth(cell.date));
};

const INDEX_STEPS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -4,
  ArrowDown: 4,
};

const moveIndex = (index: number): void => {
  focusIndex.value = Math.min(cells.value.length - 1, Math.max(0, index));
};

const onKeydown = (event: KeyboardEvent): void => {
  if (props.disabled) return;
  const step = INDEX_STEPS[event.key];
  if (step !== undefined) {
    event.preventDefault();
    moveIndex(focusIndex.value + step);
    return;
  }
  if (event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    moveIndex(event.key === 'Home' ? 0 : cells.value.length - 1);
    return;
  }
  if (event.key === 'PageUp' || event.key === 'PageDown') {
    event.preventDefault();
    applyPage(event.key === 'PageUp' ? -1 : 1);
    return;
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const cell = cells.value[focusIndex.value];
    if (cell) selectCell(cell);
  }
};
</script>

<template>
  <div class="u-unit-grid" :class="`u-unit-grid--${unit}`">
    <div class="u-unit-grid__header">
      <button
        type="button"
        class="u-unit-grid__nav"
        tabindex="-1"
        aria-hidden="true"
        @click="applyPage(-1)"
      >
        <svg viewBox="0 0 24 24" focusable="false"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <span class="u-unit-grid__title" aria-live="polite">{{ pageTitle }}</span>
      <button
        type="button"
        class="u-unit-grid__nav"
        tabindex="-1"
        aria-hidden="true"
        @click="applyPage(1)"
      >
        <svg viewBox="0 0 24 24" focusable="false"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </div>

    <div
      class="u-unit-grid__body"
      role="grid"
      :aria-label="label || undefined"
      :aria-disabled="disabled ? 'true' : undefined"
      @keydown="onKeydown"
    >
      <div v-for="row in rowCount" :key="row" class="u-unit-grid__row" role="row">
        <button
          v-for="cell in cells.slice((row - 1) * 4, row * 4)"
          :key="cell.date.getTime()"
          type="button"
          class="u-unit-grid__cell"
          :class="{
            'is-selected': cell.selected,
            'is-in-range': cell.inRange,
            'is-disabled': cell.disabled,
          }"
          role="gridcell"
          :data-date="formatDate(cell.date, 'yyyy-MM-dd')"
          :tabindex="cells.indexOf(cell) === focusIndex ? 0 : -1"
          :aria-selected="cell.selected ? 'true' : 'false'"
          :aria-disabled="cell.disabled ? 'true' : undefined"
          :disabled="cell.disabled"
          @click="selectCell(cell)"
          @focus="focusIndex = cells.indexOf(cell)"
        >
          {{ cell.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.u-unit-grid {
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

.u-unit-grid__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-2);
}

.u-unit-grid__title {
  flex: 1;
  min-width: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
  text-align: center;
}

.u-unit-grid__nav {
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

.u-unit-grid__nav svg {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-unit-grid__nav path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}


.u-unit-grid__body {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-unit-grid__row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-unit-grid__cell {
  min-width: 0;
  min-height: var(--uilo-size-32);
  padding: 0 var(--uilo-space-1);
  border: var(--uilo-border-width-hairline) solid transparent;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-unit-grid__cell.is-in-range {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.u-unit-grid__cell.is-selected {
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
  font-weight: var(--uilo-font-weight-medium);
}

.u-unit-grid__cell.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}


@media (hover: hover) and (pointer: fine) {
  .u-unit-grid__nav:hover {
    border-color: var(--uilo-color-border-default);
    background: var(--uilo-color-bg-subtle);
  }

  .u-unit-grid__cell:not(.is-disabled, .is-selected):hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-unit-grid__nav {
    width: var(--uilo-size-44);
    height: var(--uilo-size-44);
  }

  .u-unit-grid__cell {
    min-height: var(--uilo-size-44);
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-unit-grid__nav) {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
}

:global(html[data-uilo-touch] .u-unit-grid__cell) {
  min-height: var(--uilo-size-44);
  font-size: var(--uilo-font-size-16);
}
</style>
