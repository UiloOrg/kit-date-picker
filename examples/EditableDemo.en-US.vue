<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      editable
      format="yyyy/MM/dd"
      placeholder="Type or pick a date"
      label="Date"
    />
    <p class="demo__hint">
      Type yyyy/MM/dd and press Enter or blur to submit; invalid text reverts and marks an error.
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
