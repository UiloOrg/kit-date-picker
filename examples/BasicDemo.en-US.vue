<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
const changes = ref(0);
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      clearable
      placeholder="Select a date"
      label="Date"
      @change="changes += 1"
    />
    <code class="demo__value">{{ value instanceof Date ? value.toISOString() : value }}</code>
    <span class="demo__hint">change count: {{ changes }}</span>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-360);
}

.demo__value {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.demo__hint {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}
</style>
