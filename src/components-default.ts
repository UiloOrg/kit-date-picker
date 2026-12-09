import type { Emits as UDatePickerEmits, Props as UDatePickerProps } from './UDatePicker.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDatePicker?: UiloComponentDefault<UDatePickerProps, UDatePickerEmits, object>;
  }
}
