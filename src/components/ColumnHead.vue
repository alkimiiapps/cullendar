<template>
  <slot v-bind="{ date, style }"/>
</template>

<script lang="ts" setup>
// Libraries
import { reactive, computed, toRefs, provide, type CSSProperties } from 'vue'
// Types
import type { VirtualItem } from '@tanstack/vue-virtual'
// Utils
import toPx from '../utils/format/ToPx'
// Composables
import useApi from '../composables/Api'
import { ColumnHeadKey } from '../composables/Inject/keys'

const props = defineProps<{ col: VirtualItem }>()

const api = useApi()

const { view, layout } = toRefs(api)

const date = computed(() => view.value.dates.at(props.col.index)!)
const style = computed(() => toHeadStyle(props.col))

provide(ColumnHeadKey, reactive({ date, style }))

function toHeadStyle(col: VirtualItem): CSSProperties {
  return {
    height: toPx(layout.value.dayHeadSize),
    width: toPx(col.size),
    transform: `translateX(${toPx(col.start)}) translateY(0)`,
    position: 'absolute',
    top: 0,
    left: 0
  }
}

defineOptions({ inheritAttrs: false })
</script>
