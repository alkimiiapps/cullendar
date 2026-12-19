// Libraries
import { shallowRef, ref, computed, type ComputedRef } from 'vue'
import { Temporal } from 'temporal-polyfill'
// Types
import type { BuildViewResult, BuildLayoutResult, BuildInternalResult, BuildElementsResult, Virtualizer } from '../types'
// Utils
import randomString from '../utils/string/Random'

const MINUTES_PER_DAY = 1440
const MINUTES_PER_UNIT = new Map([['days', MINUTES_PER_DAY], ['weeks', MINUTES_PER_DAY * 7]])

export default function build(elements: BuildElementsResult, view: ComputedRef<BuildViewResult>, layout: ComputedRef<BuildLayoutResult>): BuildInternalResult {
  const id = randomString()
  const dataTransferType = 'application/x-cullendar-drag-event'

  const rowVirtualizer = shallowRef<Virtualizer>()
  const colVirtualizer = shallowRef<Virtualizer>()

  const isDragging = ref(false)
  const isResizing = ref(false)

  const resizeDates = ref(new Set<string>())
  const resizeResources = ref(new Set<string>())
  const collapsedResourceGroups = ref(new Set<string>())

  const builtDurations = computed(() => buildDurations(view.value))
  const durations = computed(() => builtDurations.value.durations)
  const totalDuration = computed(() => Math.max(builtDurations.value.total, 1))

  const scale = computed(() => calculateScale(layout.value.daySize, elements.timelineClientWidth.value, totalDuration.value))
  const width = computed(() => totalDuration.value * scale.value)

  return {
    id,
    dataTransferType,
    isDragging,
    isResizing,
    rowVirtualizer,
    colVirtualizer,
    durations,
    scale,
    width,
    resizeDates,
    resizeResources,
    collapsedResourceGroups
  }
}

function buildDurations(view: BuildViewResult): { durations: Map<string, number>, total: number } {
  const durations = new Map<string, number>()
  const cachedDuration = MINUTES_PER_UNIT.get(view.unit)

  let total = 0

  for (var i = 0; i < view.dates.length; i++) {
    const val = view.dates[i]

    if (cachedDuration) {
      durations.set(val, cachedDuration)
      total += cachedDuration
      continue
    }

    const date = Temporal.PlainDate.from(val)
    const next = date.add({ [view.unit]: 1 })
    const minutes = date.until(next).total('minutes')

    durations.set(val, minutes)
    total += minutes
  }

  return { durations, total }
}

function calculateScale(daySize: number, viewport: number, duration: number): number {
  const min = Math.max(daySize, 1) / MINUTES_PER_DAY
  const fit = viewport / duration

  return Math.max(min, fit)
}
