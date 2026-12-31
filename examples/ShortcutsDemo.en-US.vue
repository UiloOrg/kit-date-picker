<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');

const startOfToday = (): Date => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const shortcuts = [
  { label: 'Today', value: startOfToday },
  {
    label: 'Last 7 days',
    value: (): [Date, Date] => {
      const end = startOfToday();
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      return [start, end];
    },
  },
  {
    label: 'This month',
    value: (): [Date, Date] => {
      const now = new Date();
      return [
        new Date(now.getFullYear(), now.getMonth(), 1),
        new Date(now.getFullYear(), now.getMonth() + 1, 0),
      ];
    },
  },
];
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      :shortcuts="shortcuts"
      show-today
      today-label="Today"
      clearable
      placeholder="Select a date"
      label="Quick select"
    />
    <p class="demo__hint">
      Shortcuts sit in the panel and a back-to-today button sits in the footer.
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

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
