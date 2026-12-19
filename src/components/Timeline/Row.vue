<template>
  <Row v-slot="scope" :row="row">
    <slot v-bind="{ eventRows, ...scope }"/>
  </Row>
</template>

<script lang="ts" setup>
// Libraries
import { computed, toRefs } from 'vue'
import { Temporal } from 'temporal-polyfill'
// Types
import type { Event, EventRow, EventRowMeasurement, BuildViewResult } from '../../types'
import type { VirtualItem } from '@tanstack/vue-virtual'
// Utils
import isPlainDate from '../../utils/date/IsPlainDate'
// Composables
import useApi from '../../composables/Api.ts'
// Components
import Row from '../Row.vue'

const props = defineProps<{ row: VirtualItem }>()

const api = useApi()
const { resources, internal } = toRefs(api)

const resource = computed(() => resources.value.values.at(props.row.index)!)
const events = computed(() => api.utils.getEvents(resource.value.id))

const eventRowMeasurements = computed(() => measure(events.value, api.view))
const eventRows = computed(() => build(eventRowMeasurements.value, internal.value.scale, internal.value.width))

function measure(events: Event[], view: BuildViewResult): EventRowMeasurement[] {
  const result: EventRowMeasurement[] = []

  const plainDateOrigin = Temporal.PlainDate.from(view.start)
  const zonedOrigin = plainDateOrigin.toZonedDateTime(view.timezone)

  for (let i = 0; i < events.length; i++) {
    const event = events[i]

    const isDateOnly = isPlainDate(event.start) && isPlainDate(event.end)
    const origin = isDateOnly ? plainDateOrigin : zonedOrigin

    const start = isDateOnly ? Temporal.PlainDate.from(event.start) : Temporal.Instant.from(event.start).toZonedDateTimeISO(view.timezone)
    const end = isDateOnly ? Temporal.PlainDate.from(event.end) : Temporal.Instant.from(event.end).toZonedDateTimeISO(view.timezone)

    result.push({
      event,
      start: origin.until(start).total({ unit: 'minutes', relativeTo: origin }),
      duration: start.until(end).total({ unit: 'minutes', relativeTo: start })
    })
  }

  return result
}
function build(measurements: EventRowMeasurement[], scale: number, width: number): EventRow[] {
  const result: EventRow[] = []

  for (let i = 0; i < measurements.length; i++) {
    const measurement = measurements[i]
    const startPos = Math.floor(scale * measurement.start)
    const endPos = startPos + Math.floor(scale * measurement.duration)

    if (endPos <= 0 || startPos >= width)
      continue

    const clippedStart = Math.max(startPos, 0)
    const clippedEnd = Math.min(endPos, width)

    result.push({
      event: measurement.event,
      start: clippedStart,
      end: clippedEnd,
      size: clippedEnd - clippedStart
    })
  }

  return result
}

defineOptions({ inheritAttrs: false })
</script>
