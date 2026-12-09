<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const disabledValue = ref<Date | null>(new Date(2026, 5, 15));
const readonlyValue = ref<Date | null>(new Date(2026, 5, 15));
const invalidValue = ref<Date | null>(new Date(2026, 5, 15));
const requiredValue = ref<Date | null>(null);
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">States</h3>
    <div class="demo">
      <UDatePicker v-model="disabledValue" disabled placeholder="Disabled" label="Disabled" />
      <UDatePicker v-model="readonlyValue" read-only placeholder="Read-only" label="Read-only" />
      <UDatePicker v-model="invalidValue" invalid placeholder="Invalid" label="Invalid" />
      <UDatePicker v-model="requiredValue" required placeholder="Required" label="Required" />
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
  width: var(--uilo-size-220);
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
