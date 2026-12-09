<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      placement="top"
      :sub-components="{ calendar: { props: { showWeekNumbers: true } } }"
      placeholder="顶部弹出并透传日历"
      label="内部组件"
    >
      <template #sub-component-popover-title>面板标题</template>
      <template #sub-component-calendar-cell="{ dayNumber }">
        <span class="demo__cell">{{ dayNumber }}</span>
      </template>
    </UDatePicker>
    <p class="demo__hint">
      通过 subComponents 打开日历周序号，并用 sub-component-popover-title 与
      sub-component-calendar-cell 覆盖内部插槽。
    </p>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-280);
  max-width: 100%;
}

.demo__cell {
  font-variant-numeric: tabular-nums;
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
