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
      placeholder="Open upward with calendar passthrough"
      label="Internal components"
    >
      <template #sub-component-popover-title>Panel title</template>
      <template #sub-component-calendar-cell="{ dayNumber }">
        <span class="demo__cell">{{ dayNumber }}</span>
      </template>
    </UDatePicker>
    <p class="demo__hint">
      subComponents enables calendar week numbers, while sub-component-popover-title and
      sub-component-calendar-cell override the internal slots.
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
