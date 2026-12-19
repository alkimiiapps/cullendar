<template>
  <span
    v-if="droppable && column.resource.isEventDroppable"
    :style="style"
    :data-dragover="isDragOver"
    @dragenter="onDragenter"
    @dragleave="isDragOver = false"
    @dragover.prevent
    @drop="onDrop"/>
</template>

<script lang="ts" setup>
// Libraries
import { ref, computed, toRefs, type CSSProperties } from 'vue'
import { Temporal } from 'temporal-polyfill'
// Types
import type { Event, ToPayloadOptions, DragDropNewTimesResult, DragDropCallbackPayload } from '../../types'
// Utils
import toArray from '../../utils/ToArray'
import isPlainDate from '../../utils/date/IsPlainDate'
import toPlainDateString from '../../utils/date/ToPlainDateString'
// Composables
import useApi from '../../composables/Api'
import useColumn from '../../composables/Column'

withDefaults(defineProps<{ droppable?: boolean }>(), { droppable: true })

const api = useApi()
const column = useColumn()

const { view, callbacks, internal } = toRefs(api)

const isDragOver = ref(false)

const style = computed<CSSProperties>(() => ({
  position: 'absolute',
  inset: 0,
  pointerEvents: internal.value.isDragging ? 'all' : 'none',
  zIndex: internal.value.isDragging ? 1 : undefined
}))

function onDragenter(e: DragEvent): void {
  if (isValidTransfer(e))
    isDragOver.value = true
}
function onDrop(e: DragEvent): void {
  if (!isValidTransfer(e))
    return

  isDragOver.value = false

  const data = JSON.parse(e.dataTransfer.getData(internal.value.dataTransferType))

  if (!data.id)
    return callbacks.value.onAddEvent(toPayload({ data }))

  const originDate = toPlainDateString(data.start, view.value.timezone)

  if ((originDate === column.date) && toArray(data.resourceId).includes(column.resource.id))
    return

  const times = isPlainDate(data.start) ? toNewDates(data) : toNewTimes(data)
  const payload = toPayload({ event: data, times })

  if (!callbacks.value.onBeforeDropEvent(payload))
    return

  callbacks.value.onMoveEvent(payload)
}
function isValidTransfer(e: DragEvent): e is DragEvent & { dataTransfer: DataTransfer } {
  if (!e.dataTransfer)
    return false

  return e.dataTransfer.types.includes(internal.value.dataTransferType)
}
function toNewDates(event: Event): DragDropNewTimesResult {
  const day = Temporal.PlainDate.from(column.date)
  const duration = Temporal.PlainDate.from(event.start).until(Temporal.PlainDate.from(event.end))

  return {
    start: day.toString(),
    end: day.add(duration).toString()
  }
}
function toNewTimes(event: Event): DragDropNewTimesResult {
  const day = Temporal.PlainDate.from(column.date)
  const start = Temporal.Instant.from(event.start).toZonedDateTimeISO(view.value.timezone)
  const end = Temporal.Instant.from(event.end).toZonedDateTimeISO(view.value.timezone)
  const duration = start.until(end)

  const newStart = start.with({
    year: day.year,
    month: day.month,
    day: day.day
  })

  return {
    start: newStart.toString({ timeZoneName: 'never' }),
    end: newStart.add(duration).toString({ timeZoneName: 'never' })
  }
}
function toPayload(options: ToPayloadOptions = {}): DragDropCallbackPayload {
  return {
    ...options,
    date: column.date,
    resource: column.resource,
    view: view.value
  }
}
</script>
