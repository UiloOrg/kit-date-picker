<script setup lang="ts">
import { ref } from 'vue';

import {
  UDatePicker,
  type DatePickerExpose,
  type DatePickerModelValue,
  type DatePickerShortcut,
  type DatePickerSubComponents,
  type DatePickerType,
} from '@uilo/kit-date-picker';

const mainRef = ref<DatePickerExpose | null>(null);
const disabledRef = ref<DatePickerExpose | null>(null);
const mainValue = ref<DatePickerModelValue>('2026-06-17');
const mainOutput = ref('');
const mainChanges = ref(0);
const mainClears = ref(0);
const mainVisible = ref('');
const mainPanel = ref('');

const rangeValue = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
const rangePanel = ref('');
const confirmRange = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
const editableValue = ref<DatePickerModelValue>('2026-06-15');
const editableChanges = ref(0);
const editableRange = ref<[Date, Date | null]>([new Date(2026, 5, 1), null]);
const editableQuarterValue = ref<DatePickerModelValue>(new Date(2026, 3, 1));
const monthValue = ref<DatePickerModelValue>(new Date(2026, 5, 1));
const yearValue = ref<DatePickerModelValue>(new Date(2026, 0, 1));
const quarterValue = ref<DatePickerModelValue>(new Date(2026, 3, 1));
const monthRange = ref<[Date, Date | null]>([new Date(2026, 5, 1), null]);
const monthRangeEarlier = ref<[Date, Date | null]>([new Date(2026, 5, 1), null]);
const monthRangeLimit = ref<[Date, Date | null]>([new Date(2026, 5, 1), null]);
const sheetMonthRange = ref<[Date, Date | null]>([new Date(2026, 1, 1), new Date(2026, 5, 1)]);
const sheetYearRange = ref<[Date, Date | null]>([new Date(2025, 0, 1), new Date(2026, 0, 1)]);
const sheetQuarterValue = ref<DatePickerModelValue>(new Date(2026, 3, 1));
const disabledValue = ref<DatePickerModelValue>(new Date(2026, 5, 15));
const readonlyConfirmValue = ref<DatePickerModelValue>(new Date(2026, 5, 15));
const mode = ref<'popover' | 'sheet'>('popover');
const modeValue = ref<DatePickerModelValue>(new Date(2026, 5, 15));
const customType = 'custom' as unknown as DatePickerType;
const customTypeValue = ref<DatePickerModelValue>('2026-06-15');
const subValue = ref<DatePickerModelValue>('2026-06-15');
const shortcutSingle = ref<DatePickerModelValue>('2026-06-15');
const shortcutRange = ref<[Date, Date | null]>([new Date(2026, 6, 1), new Date(2026, 6, 2)]);

const singleShortcuts: DatePickerShortcut[] = [
  { label: '固定日', value: new Date(2026, 6, 1) },
  { label: '动态日', value: () => new Date(2026, 6, 2) },
];
const rangeShortcuts: DatePickerShortcut[] = [
  {
    label: '短区间',
    value: (): [Date, Date] => [new Date(2026, 6, 1), new Date(2026, 6, 4)],
  },
  {
    label: '长区间',
    value: (): [Date, Date] => [new Date(2026, 6, 1), new Date(2026, 7, 1)],
  },
];

const subComponents: DatePickerSubComponents = {
  calendar: { props: { showWeekNumbers: true } },
  popover: { props: { placement: 'top' } },
  drawer: { props: { title: '子抽屉' } },
};

const readMain = (): void => {
  const instance = mainRef.value;
  if (!instance) {
    mainOutput.value = 'missing';
    return;
  }
  mainOutput.value = [
    instance.root ? instance.root.className : 'no-root',
    instance.subComponents.popover ? 'popover' : 'no-popover',
    instance.subComponents.drawer ? 'drawer' : 'no-drawer',
  ].join('|');
};

const focusMain = (): void => {
  mainRef.value?.focus();
};

const openMain = (): void => {
  mainRef.value?.open();
};

const closeMain = (): void => {
  mainRef.value?.close();
};

const clearMain = (): void => {
  mainRef.value?.clear();
};

const setMainValue = (): void => {
  mainValue.value = '2026-08-09';
};

const toggleMode = (): void => {
  mode.value = mode.value === 'popover' ? 'sheet' : 'popover';
};

const openDisabled = (): void => {
  disabledRef.value?.open();
};

const clearDisabled = (): void => {
  disabledRef.value?.clear();
};

const logVisible = (open: boolean): void => {
  mainVisible.value = String(open);
};

const logMainPanel = (month: Date): void => {
  mainPanel.value = `${month.getFullYear()}-${month.getMonth() + 1}`;
};

const logRangePanel = (month: Date): void => {
  rangePanel.value = `${month.getFullYear()}-${month.getMonth() + 1}`;
};
</script>

<template>
  <div id="coverage-date-picker">
    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-main"
        ref="mainRef"
        v-model="mainValue"
        clearable
        show-today
        today-label="今天"
        placeholder="主日期"
        label="主日期"
        @change="mainChanges += 1"
        @clear="mainClears += 1"
        @visible-change="logVisible"
        @panel-change="logMainPanel"
      />
      <button id="dp-focus" type="button" @click="focusMain">聚焦</button>
      <button id="dp-open" type="button" @click="openMain">打开</button>
      <button id="dp-close" type="button" @click="closeMain">关闭</button>
      <button id="dp-clear-expose" type="button" @click="clearMain">清空</button>
      <button id="dp-read" type="button" @click="readMain">读取</button>
      <button id="dp-set-value" type="button" @click="setMainValue">更新值</button>
      <span id="dp-main-output">{{ mainOutput }}</span>
      <span id="dp-main-changes">{{ mainChanges }}</span>
      <span id="dp-main-clears">{{ mainClears }}</span>
      <span id="dp-main-visible">{{ mainVisible }}</span>
      <span id="dp-main-panel">{{ mainPanel }}</span>
    </section>

    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-range"
        v-model="rangeValue"
        range
        show-today
        today-label="今天"
        clearable
        placeholder="范围"
        label="范围"
        @panel-change="logRangePanel"
      />
      <span id="dp-range-panel">{{ rangePanel }}</span>
      <UDatePicker
        id="dp-range-confirm"
        v-model="confirmRange"
        range
        need-confirm
        show-today
        today-label="今天"
        clearable
        :max-range="31"
        range-start-label="开始"
        range-end-label="结束"
        range-hint="最多选择 31 天"
        placeholder="确认范围"
        label="确认范围"
      />
    </section>

    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-editable"
        v-model="editableValue"
        editable
        format="yyyy/MM/dd"
        clearable
        placeholder="可输入"
        label="可输入"
        @change="editableChanges += 1"
      />
      <span id="dp-editable-changes">{{ editableChanges }}</span>
      <UDatePicker
        id="dp-editable-range"
        v-model="editableRange"
        range
        editable
        format="yyyy/MM/dd"
        :max-range="31"
        placeholder="可输入范围"
        label="可输入范围"
      />
      <UDatePicker
        id="dp-editable-quarter"
        v-model="editableQuarterValue"
        type="quarter"
        editable
        format="yyyy Q"
        placeholder="可输入季度"
        label="可输入季度"
      />
    </section>

    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-month"
        v-model="monthValue"
        type="month"
        placeholder="月份"
        label="月份"
        @panel-change="logMainPanel"
      />
      <UDatePicker id="dp-year" v-model="yearValue" type="year" placeholder="年份" label="年份" />
      <UDatePicker
        id="dp-quarter"
        v-model="quarterValue"
        type="quarter"
        placeholder="季度"
        label="季度"
      />
      <UDatePicker
        id="dp-month-range"
        v-model="monthRange"
        type="month"
        range
        placeholder="月份范围"
        label="月份范围"
      />
      <UDatePicker
        id="dp-month-range-earlier"
        v-model="monthRangeEarlier"
        type="month"
        range
        placeholder="月份提前"
        label="月份提前"
      />
      <UDatePicker
        id="dp-month-range-limit"
        v-model="monthRangeLimit"
        type="month"
        range
        need-confirm
        :max-range="31"
        placeholder="月份限制"
        label="月份限制"
      />
    </section>

    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-sheet-month"
        v-model="sheetMonthRange"
        type="month"
        mobile-mode="sheet"
        range
        placeholder="底部月份范围"
        label="底部月份范围"
      />
      <UDatePicker
        id="dp-sheet-year"
        v-model="sheetYearRange"
        type="year"
        mobile-mode="sheet"
        range
        placeholder="底部年份范围"
        label="底部年份范围"
      />
      <UDatePicker
        id="dp-sheet-quarter"
        v-model="sheetQuarterValue"
        type="quarter"
        mobile-mode="sheet"
        placeholder="底部季度"
        label="底部季度"
      />
    </section>

    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-disabled"
        ref="disabledRef"
        v-model="disabledValue"
        disabled
        clearable
        show-today
        today-label="今天"
        placeholder="禁用"
        label="禁用"
      />
      <button id="dp-disabled-open" type="button" @click="openDisabled">打开禁用</button>
      <button id="dp-disabled-clear" type="button" @click="clearDisabled">清空禁用</button>
      <UDatePicker
        id="dp-readonly-confirm"
        v-model="readonlyConfirmValue"
        read-only
        need-confirm
        show-today
        today-label="今天"
        placeholder="只读确认"
        label="只读确认"
      />
      <UDatePicker
        id="dp-mode"
        v-model="modeValue"
        :mobile-mode="mode"
        clearable
        placeholder="模式切换"
        label="模式切换"
      />
      <button id="dp-toggle-mode" type="button" @click="toggleMode">切换模式</button>
    </section>

    <section class="coverage-date-picker__item">
      <UDatePicker
        id="dp-shortcut-single"
        v-model="shortcutSingle"
        :shortcuts="singleShortcuts"
        placeholder="快捷单日"
        label="快捷单日"
      />
      <UDatePicker
        id="dp-shortcut-range"
        v-model="shortcutRange"
        range
        :max-range="5"
        :shortcuts="rangeShortcuts"
        placeholder="快捷区间"
        label="快捷区间"
      />
      <UDatePicker
        id="dp-sub"
        v-model="subValue"
        :sub-components="subComponents"
        placeholder="子组件"
        label="子组件"
      >
        <template #sub-component-popover-title>面板标题</template>
        <template #sub-component-calendar-cell="{ dayNumber }">
          <span class="dp-cell">{{ dayNumber }}</span>
        </template>
      </UDatePicker>
      <UDatePicker
        id="dp-custom"
        v-model="customTypeValue"
        :type="customType"
        placeholder="自定义"
        label="自定义"
      />
    </section>
  </div>
</template>

<style scoped>
.coverage-date-picker__item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-block-end: var(--uilo-space-3);
}
</style>
