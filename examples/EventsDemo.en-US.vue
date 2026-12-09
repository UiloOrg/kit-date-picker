<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker, type DatePickerValue } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');
const events = ref<string[]>([]);

const record = (entry: string): void => {
  events.value = [entry, ...events.value].slice(0, 6);
};

const onChange = (next: DatePickerValue): void => {
  record(`change: ${Array.isArray(next) ? next.map(String).join(' ~ ') : String(next)}`);
};
</script>

<template>
  <div class="demo">
    <UDatePicker
      v-model="value"
      clearable
      placeholder="Select a date"
      label="Event log"
      @change="onChange"
      @clear="record('clear')"
      @visible-change="record(`visibleChange: ${$event}`)"
      @panel-change="record(`panelChange: ${$event.getFullYear()}-${$event.getMonth() + 1}`)"
    />
    <ul class="demo__log">
      <li v-for="(item, index) in events" :key="index">{{ item }}</li>
    </ul>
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

.demo__log {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  margin: 0;
  padding: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  list-style: none;
}
</style>
