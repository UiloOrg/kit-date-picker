<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const date = ref<Date | string | null>('2026-06-15');
const month = ref<Date | null>(new Date(2026, 5, 1));
const year = ref<Date | null>(new Date(2026, 0, 1));
const quarter = ref<Date | null>(new Date(2026, 3, 1));
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Types and formats</h3>
    <div class="demo">
      <UDatePicker
        v-model="date"
        type="date"
        format="yyyy/MM/dd"
        placeholder="Date"
        label="Date"
      />
      <UDatePicker v-model="month" type="month" placeholder="Month" label="Month" />
      <UDatePicker v-model="year" type="year" placeholder="Year" label="Year" />
      <UDatePicker v-model="quarter" type="quarter" placeholder="Quarter" label="Quarter" />
    </div>
  </section>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo > * {
  width: var(--uilo-size-240);
  max-width: 100%;
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
