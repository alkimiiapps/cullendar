// Types
import { type Ref } from 'vue'
import type { InternalResource, InternalResourceGroup, InternalResourceOrGroup, Resource, BuildResourcesResult, BuildInternalResult } from '../types'
// Utils
import removeKeys from '../utils/object/RemoveKeys'
import sortByNOrder from '../utils/array/sortByNOrder'

const EXCLUDED_RESOURCE_FIELDS = ['id', 'nOrder', 'isGroup', 'isCollapsed', 'resources']

export default function build(resources: Resource[] = [], internal: BuildInternalResult): BuildResourcesResult {
  const sortedResources = sortByNOrder<Resource>(resources)

  const values: InternalResourceOrGroup[] = []
  const map: Map<string, number> = new Map()

  for (var i = 0; i < sortedResources.length; i++) {
    const resource = sortedResources[i]
    const parent = resource.resources ? toInternalResourceGroup(resource, internal.collapsedResourceGroups) : toInternalResource(resource)

    map.set(parent.id, values.length)
    values.push(parent)

    if (parent.isGroup && !parent.isCollapsed && parent.resources.length) {
      for (var j = 0; j < parent.resources.length; j++) {
        const child = parent.resources[j]

        map.set(child.id, values.length)
        values.push(child)
      }
    }
  }

  return {
    values,
    map
  }
}

function toInternalResource(resource: Resource): InternalResource {
  return {
    id: resource.id,
    nOrder: resource.nOrder,
    isGroup: false,
    isEventDroppable: resource.isEventDroppable ?? true,
    data: removeKeys(resource, EXCLUDED_RESOURCE_FIELDS)
  }
}

function toInternalResourceGroup(resource: Resource, collapsedResourceGroups: Ref<Set<string>>): InternalResourceGroup {
  const internalResource = toInternalResource(resource)
  const isCollapsed = collapsedResourceGroups.value.has(resource.id)

  return {
    ...internalResource,
    isGroup: true,
    isCollapsed,
    resources: sortByNOrder<InternalResource>(resource.resources!.map(v => toInternalResource(v))),
    open: () => collapsedResourceGroups.value.delete(resource.id),
    close: () => collapsedResourceGroups.value.add(resource.id),
    toggle: () => isCollapsed ? collapsedResourceGroups.value.delete(resource.id) : collapsedResourceGroups.value.add(resource.id)
  }
}
