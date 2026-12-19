// Libraries
import { ref } from 'vue'
// Types
import type { BuildElementsResult } from '../types'

export default function build(): BuildElementsResult {
  const calendar = ref()
  const timeline = ref()
  const resources = ref()

  const timelineClientWidth = ref(0)
  const timelineScrollbarHeight = ref(0)

  return {
    calendar,
    timeline,
    resources,
    timelineClientWidth,
    timelineScrollbarHeight
  }
}
