<template>
  <slot v-bind="{ resource, date, events, style, isResizeOver }"/>
</template>

<script lang="ts" setup>
// Libraries
import { computed, provide, reactive, toRefs, type CSSProperties } from 'vue'
import { Temporal } from 'temporal-polyfill'
// Composables
import useApi from '../../composables/Api'
import { ColumnKey } from '../../composables/Inject/keys'
// Types
import type { Event } from '../../types'
import type { VirtualItem } from '@tanstack/vue-virtual'
// Utils
import toPx from '../../utils/format/ToPx'
import isPlainDate from '../../utils/date/IsPlainDate'

const props = defineProps<{
  row: VirtualItem,
  col: VirtualItem
}>()

const api = useApi()
const { view, resources, internal, utils } = toRefs(api)

const resource = computed(() => resources.value.values.at(props.row.index)!)
const date = computed(() => view.value.dates.at(props.col.index)!)

const eventsOnDate = computed(() => utils.value.getEvents(resource.value.id, date.value))
const instants = computed(() => buildInstants(eventsOnDate.value))
const events = computed(() => eventsOnDate.value.slice().sort((a, b) => Temporal.Instant.compare(instants.value.get(a.id)!, instants.value.get(b.id)!)))

const style = computed(() => toColStyle(props.row, props.col))
const isResizeOver = computed(() => internal.value.resizeResources.has(resource.value.id) && internal.value.resizeDates.has(date.value))

provide(ColumnKey, reactive({ resource, date, events, style, isResizeOver }))

function toColStyle(row: VirtualItem, col: VirtualItem): CSSProperties {
  return {
    width: toPx(col.size),
    height: toPx(row.size),
    transform: `translateX(${toPx(col.start)}) translateY(${toPx(row.start)})`,
    position: 'absolute',
    top: 0,
    left: 0
  }
}
function buildInstants(events: Event[]): Map<Event['id'], Temporal.Instant> {
  const result: Map<string, Temporal.Instant> = new Map()

  for (let i = 0; i < events.length; i++) {
    const event = events[i]
    const instant = isPlainDate(event.start) ? Temporal.PlainDate.from(event.start).toZonedDateTime(view.value.timezone).toInstant() : Temporal.Instant.from(event.start)

    result.set(event.id, instant)
  }

  return result
}

defineOptions({ name: 'Column', inheritAttrs: false })
</script>
