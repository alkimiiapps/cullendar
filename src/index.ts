// API
import create from './api'
// Types
import type { App } from 'vue'
// Composables
import useApi from './composables/Api.ts'
import useColumn from './composables/Column.ts'
import useColumnHead from './composables/ColumnHead.ts'
import useRow from './composables/Row.ts'
// Components
import Cullendar from './index.vue'
import Column from './components/Column/index.vue'
import Row from './components/Row.vue'
import DragEvent from './components/Timeline/DragEvent.vue'
import ResizeHandle from './components/Timeline/ResizeHandle.vue'
import ColumnDropzone from './components/Column/Dropzone.vue'
import ColumnHead from './components/ColumnHead.vue'
import TimelineRow from './components/Timeline/Row.vue'

export type * from './types'

export default { install: (app: App) => app.component('Cullendar', Cullendar) }

export {
  Cullendar,
  Column,
  Row,
  DragEvent,
  ColumnDropzone,
  ResizeHandle,
  ColumnHead,
  TimelineRow,
  useApi,
  useColumn,
  useColumnHead,
  useRow,
  create
}
