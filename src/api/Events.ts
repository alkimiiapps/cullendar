// Types
import type { Event, BuildEventsResult } from '../types'
// Utils
import toPlainDateString from '../utils/date/ToPlainDateString'
import toArray from '../utils/ToArray'
import getOrSet from '../utils/map/GetOrSet'

export default function build(events: Event[] = [], timezone: string): BuildEventsResult {
  const values: Event[] = []
  const resourceDateMap = new Map<string, Map<string, Event[]>>()

  for (var i = 0; i < events.length; i++) {
    const event = events[i]
    const date = toPlainDateString(event.start, timezone)
    const resourceIds = [...new Set(toArray(event.resourceId))]

    for (var j = 0; j < resourceIds.length; j++) {
      const resourceId = resourceIds[j]
      const dateMap = getOrSet<string, Map<string, Event[]>>(resourceDateMap, resourceId, new Map())
      const eventsPerDate = getOrSet(dateMap, date, [])

      eventsPerDate.push(event)
    }

    values.push(event)
  }

  return {
    values,
    resourceDateMap
  }
}
