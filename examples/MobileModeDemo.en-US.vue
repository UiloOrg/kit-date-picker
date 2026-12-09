<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const auto = ref<Date | null>(new Date(2026, 5, 15));
const popover = ref<Date | null>(new Date(2026, 5, 15));
const sheet = ref<Date | null>(new Date(2026, 5, 15));
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Panel mode</h3>
    <div class="demo">
      <UDatePicker v-model="auto" mobile-mode="auto" placeholder="auto" label="Auto" />
      <UDatePicker v-model="popover" mobile-mode="popover" placeholder="popover" label="Popover" />
      <UDatePicker v-model="sheet" mobile-mode="sheet" placeholder="sheet" label="Bottom sheet" />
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
