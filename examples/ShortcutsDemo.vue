<script setup lang="ts">
import { ref } from 'vue';

import { UDatePicker } from '@uilo/kit-date-picker';

const value = ref<Date | string | null>('2026-06-15');

const startOfToday = (): Date => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const shortcuts = [
  { label: '今天', value: startOfToday },
  {
    label: '近 7 天',
    value: (): [Date, Date] => {
      const end = startOfToday();
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 6);
      return [start, end];
    },
  },
  {
    label: '本月',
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
      today-label="今天"
      clearable
      placeholder="选择日期"
      label="快捷选择"
    />
    <p class="demo__hint">面板内提供快捷项，底部提供回到今天按钮。</p>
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
