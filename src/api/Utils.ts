import type { ComputedRef } from 'vue'
import type { Event, Resource, BuildViewResult, BuildEventsResult, BuildResourcesResult, BuildUtilsResult, BuildInternalResult } from '../types'
import type { ScrollToOptions } from '@tanstack/vue-virtual'
import { Temporal } from 'temporal-polyfill'

export default function build(view: ComputedRef<BuildViewResult>, events: ComputedRef<BuildEventsResult>, resources: ComputedRef<BuildResourcesResult>, internal: BuildInternalResult): BuildUtilsResult {
  function getEvents(resourceId: string, date?: string): Event[] {
    const resourceEvents = events.value.resourceDateMap.get(resourceId) || new Map()

    if (!date)
      return Array.from(resourceEvents.values()).flatMap(v => v)

    return resourceEvents.get(date) || []
  }

  function getResource(id: string): Resource | undefined {
    const index = resources.value.map.get(id)

    return index === undefined ? undefined : resources.value.values[index]
  }

  function scrollToDate(date: string, options?: ScrollToOptions): void {
    const origin = Temporal.PlainDate.from(view.value.start)
    const plainDate = Temporal.PlainDate.from(date)

    const durationFromOrigin = origin.until(plainDate)
    const startPos = Math.floor(internal.scale.value * durationFromOrigin.total({ unit: 'minutes', relativeTo: origin }))

    internal.colVirtualizer.value!.scrollToOffset(startPos, options)
  }

  function scrollToResource(resourceId: string, options?: ScrollToOptions): void {
    const index = resources.value.map.get(resourceId)

    if (index !== undefined)
      internal.rowVirtualizer.value!.scrollToIndex(index, options)
  }

  return {
    getResource,
    getEvents,
    scrollToDate,
    scrollToResource
  }
}
