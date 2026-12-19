// Libraries
import { computed, reactive, toValue, watch } from 'vue'
// Types
import type { BuildApiOptions, BuildApiResult } from '../types'
// API
import buildView from './View'
import buildLayout from './Layout'
import buildEvents from './Events'
import buildResources from './Resources'
import buildCallbacks from './Callbacks'
import buildElements from './Elements'
import buildInternal from './Internal'
import buildUtils from './Utils'

export default function create(options: BuildApiOptions = {}): BuildApiResult {
  const elements = buildElements()
  const view = computed(() => buildView(toValue(options.view)))
  const layout = computed(() => buildLayout(toValue(options.layout)))

  const internal = buildInternal(elements, view, layout)

  const events = computed(() => buildEvents(toValue(options.events), view.value.timezone))
  const resources = computed(() => buildResources(toValue(options.resources), internal))

  const callbacks = computed(() => buildCallbacks(toValue(options.callbacks)))
  const utils = buildUtils(view, events, resources, internal)

  watch(view, () => callbacks.value.onView(view.value))

  const api: BuildApiResult = reactive({
    elements,
    view,
    layout,
    events,
    resources,
    callbacks,
    utils,
    internal
  })

  return api
}
