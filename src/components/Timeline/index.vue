<template>
  <div :style="style">
    <div class="cullendar-timeline-head" style="position:sticky;top:0;z-index:1;">
      <template
        v-for="col in virtualColumns"
        :key="`col-head-${col.index}`">
        <slot name="head" v-bind="{ col }"/>
      </template>
    </div>
    <template
      v-for="row in rows"
      :key="`row-${row.index}`">
      <template
        v-for="col in virtualColumns"
        :key="`col-${row.index}-${col.index}`">
        <slot name="column" v-bind="{ row, col }"/>
      </template>
      <slot name="row" v-bind="{ row }"/>
    </template>
  </div>
</template>

<script lang="ts" setup>
// Libraries
import { ref, computed, watch, toRefs, nextTick, type CSSProperties } from 'vue'
import { useVirtualizer, type VirtualItem } from '@tanstack/vue-virtual'
// Utils
import toPx from '../../utils/format/ToPx'
// Composables
import useApi from '../../composables/Api'

const props = defineProps<{
  rows: VirtualItem[],
  height: number
}>()

const api = useApi()
const { view, layout, callbacks, internal } = toRefs(api)
const { timeline: timelineEl } = toRefs(api.elements)

const isReady = ref(false)

const options = computed(() => ({
  horizontal: true,
  count: view.value.dates.length,
  overscan: layout.value.overscan.x,
  getScrollElement: () => timelineEl.value,
  estimateSize: (index: number): number => {
    const date = api.view.dates.at(index)!

    return internal.value.durations.get(date)! * internal.value.scale
  },
  onChange: () => {
    if (isReady.value || !timelineEl.value)
      return

    isReady.value = true

    nextTick(() => callbacks.value.onReady(api))
  }
}))

const virtualizer = useVirtualizer(options)
internal.value.colVirtualizer = virtualizer.value

const virtualColumns = computed(() => virtualizer.value.getVirtualItems())

const style = computed<CSSProperties>(() => ({
  height: toPx(props.height),
  width: toPx(internal.value.width),
  position: 'relative'
}))

watch([() => internal.value.scale, () => internal.value.durations], () => virtualizer.value.measure(), { flush: 'post' })

defineOptions({ name: 'Timeline' })
</script>
