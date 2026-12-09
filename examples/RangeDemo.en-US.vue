<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const dual = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
const single = ref<[Date, Date | null]>([new Date(2026, 5, 10), null]);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Dual-month range with confirm</h3>
      <UDatePicker
        v-model="dual"
        range
        need-confirm
        show-week-numbers
        show-today
        today-label="Today"
        :max-range="31"
        :first-day-of-week="0"
        range-start-label="Start"
        range-end-label="End"
        range-hint="Pick at most 31 days"
        clearable
        placeholder="Pick a range"
        label="Date range"
      />
      <p class="demo__hint">
        Wide containers show two months side by side; narrow ones fall back to one.
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Single-month range</h3>
      <UDatePicker
        v-model="single"
        range
        single-panel
        need-confirm
        :max-range="31"
        range-start-label="Start"
        range-end-label="End"
        clearable
        placeholder="Pick in one month"
        label="Single-month range"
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
