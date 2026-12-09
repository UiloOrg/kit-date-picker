<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
</script>

<template>
  <div class="gallery-demo">
    <UDatePicker v-model="value" clearable placeholder="Select a date" label="Date" />
  </div>
</template>

<style scoped>
.gallery-demo {
  display: flex;
  flex-wrap: wrap;
  box-sizing: border-box;
  width: 100%;
  padding: var(--uilo-space-1);
}

.gallery-demo :deep(.u-date-picker) {
  width: 100%;
}
</style>
