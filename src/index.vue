<template>
  <div
    ref="calendarEl"
    :id="internal.id"
    :data-dragging="internal.isDragging"
    :data-resizing="internal.isResizing"
    class="cullendar"
    style="height:100%;min-width:0;display:flex;overflow:hidden;">
    <div
      ref="resourcesEl"
      :class="['cullendar-resources', layout.resourcesClass]"
      style="flex-shrink:0;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;border-block:none!important;"
      @scroll.passive="onScroll('Resources')">
      <div :style="style">
        <template
          v-for="row in virtualRows"
          :key="`row-${row.index}`">
          <slot
            name="resource"
            v-bind="{ api: cullendar, row }"/>
        </template>
      </div>
    </div>
    <div
      ref="timelineEl"
      :class="['cullendar-timeline', layout.timelineClass]"
      style="min-width:0;flex:1;overflow:auto;border-block:none!important;"
      @scroll.passive="onScroll('Timeline')">
      <Timeline
        :rows="virtualRows"
        :height="totalSize">
        <template #head="{ col }">
          <slot
            name="head"
            v-bind="{ api: cullendar, col }"/>
        </template>
        <template #column="{ row, col }">
          <slot
            name="column"
            v-bind="{ api: cullendar, row, col }"/>
        </template>
        <template #row="{ row }">
          <slot
            name="row"
            v-bind="{ api: cullendar, row }"/>
        </template>
      </Timeline>
    </div>
    <slot v-bind="{ api: cullendar }"/>
  </div>
</template>

<script lang="ts" setup>
// Libraries
import { computed, watch, toRefs, onMounted, onUnmounted, provide, type CSSProperties } from 'vue'
import { useVirtualizer } from '@tanstack/vue-virtual'
// Types
import type { BuildApiResult, ScrollSource } from './types'
// Utils
import toPx from './utils/format/ToPx'
// Composables
import { ApiKey } from './composables/Inject/keys.ts'
// Components
import Timeline from './components/Timeline/index.vue'

const props = defineProps<{ cullendar: BuildApiResult }>()

provide(ApiKey, props.cullendar)

const { layout, resources, internal } = toRefs(props.cullendar)
const { calendar: calendarEl, timeline: timelineEl, resources: resourcesEl, timelineClientWidth, timelineScrollbarHeight } = toRefs(props.cullendar.elements)

let lastScrollTop = 0
let resizeObserver: ResizeObserver

const rowSizes = computed(() => resources.value.values.map((resource, index) => layout.value.rowSize({ api: props.cullendar, index, resource })))

const options = computed(() => ({
  count: resources.value.values.length,
  getScrollElement: () => timelineEl.value,
  paddingStart: layout.value.dayHeadSize,
  overscan: layout.value.overscan.y,
  estimateSize: (index: number): number => rowSizes.value[index]
}))

const virtualizer = useVirtualizer(options)
internal.value.rowVirtualizer = virtualizer.value

const virtualRows = computed(() => virtualizer.value.getVirtualItems())
const totalSize = computed(() => virtualizer.value.getTotalSize())
const style = computed<CSSProperties>(() => ({
  height: toPx(totalSize.value),
  position: 'relative',
  marginBottom: toPx(timelineScrollbarHeight.value)
}))

watch(rowSizes, () => virtualizer.value.measure())

onMounted(() => {
  resizeObserver = new ResizeObserver(onResize)
  resizeObserver.observe(timelineEl.value)
})
onUnmounted(() => resizeObserver.disconnect())

function onScroll(source: ScrollSource): void {
  const from = source === 'Timeline' ? timelineEl.value : resourcesEl.value
  const to = source === 'Timeline' ? resourcesEl.value : timelineEl.value
  const top = from.scrollTop

  if (top === lastScrollTop)
    return

  lastScrollTop = top
  to.scrollTop = top
}
function onResize() {
  const el = timelineEl.value

  timelineClientWidth.value = el.clientWidth
  timelineScrollbarHeight.value = el.offsetHeight - el.clientHeight
}

defineOptions({ name: 'Cullendar' })
</script>
