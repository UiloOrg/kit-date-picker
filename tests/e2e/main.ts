import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ConstraintsDemo from '../../examples/ConstraintsDemo.vue';
import EditableDemo from '../../examples/EditableDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import MobileModeDemo from '../../examples/MobileModeDemo.vue';
import RangeDemo from '../../examples/RangeDemo.vue';
import ShortcutsDemo from '../../examples/ShortcutsDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import SubComponentsDemo from '../../examples/SubComponentsDemo.vue';
import TypesDemo from '../../examples/TypesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const demos = {
  basic: BasicDemo,
  types: TypesDemo,
  range: RangeDemo,
  editable: EditableDemo,
  shortcuts: ShortcutsDemo,
  sizes: SizesDemo,
  states: StatesDemo,
  constraints: ConstraintsDemo,
  sub: SubComponentsDemo,
  mobileMode: MobileModeDemo,
  events: EventsDemo,
  coverage: CoverageDemo,
} as const;

const key = new URLSearchParams(window.location.search).get('demo') ?? 'basic';
const component = demos[key as keyof typeof demos] ?? BasicDemo;

createApp(component).mount('#app');
