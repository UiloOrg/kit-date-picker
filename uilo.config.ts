import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UDatePicker',
      slug: 'date-picker',
      siteId: 'kit',
      sitePath: 'components/date-picker',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'TypesDemo',
        'RangeDemo',
        'EditableDemo',
        'ShortcutsDemo',
        'SizesDemo',
        'StatesDemo',
        'ConstraintsDemo',
        'SubComponentsDemo',
        'MobileModeDemo',
        'EventsDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
