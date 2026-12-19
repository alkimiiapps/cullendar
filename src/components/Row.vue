<template>
  <slot v-bind="{ resource, events, style }"/>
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
import { RowKey } from '../composables/Inject/keys'

const props = defineProps<{ row: VirtualItem }>()

const api = useApi()
const { resources } = toRefs(api)

const resource = computed(() => resources.value.values.at(props.row.index)!)
const events = computed(() => api.utils.getEvents(resource.value.id))

const style = computed(() => toRowStyle(props.row))

provide(RowKey, reactive({ resource, events, style }))

function toRowStyle(row: VirtualItem): CSSProperties {
  return {
    height: toPx(row.size),
    width: '100%',
    transform: `translateY(${toPx(row.start)})`,
    position: 'absolute',
    top: 0,
    left: 0
  }
}

defineOptions({ inheritAttrs: false })
</script>
