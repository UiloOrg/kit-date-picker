<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const dual = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
const single = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">双月范围与确认</h3>
      <UDatePicker
        v-model="dual"
        range
        need-confirm
        show-week-numbers
        show-today
        today-label="今天"
        :max-range="31"
        :first-day-of-week="0"
        range-start-label="开始"
        range-end-label="结束"
        range-hint="最多选择 31 天"
        clearable
        placeholder="选择区间"
        label="日期范围"
      />
      <p class="demo__hint">宽容器内并排双月，窄容器自动回退为单月；选择后点击确认提交。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">单月范围</h3>
      <UDatePicker
        v-model="single"
        range
        single-panel
        need-confirm
        :max-range="31"
        range-start-label="开始"
        range-end-label="结束"
        clearable
        placeholder="选择单月"
        label="单月范围"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
  min-width: 0;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item > :deep(.u-date-picker__host) {
  max-width: var(--uilo-size-360);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
