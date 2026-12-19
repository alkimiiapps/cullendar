import type { ComputedRef, Ref, ShallowRef, UnwrapRef, MaybeRef, MaybeRefOrGetter, CSSProperties } from 'vue'
import type { Virtualizer as TanstackVirtualizer, ScrollToOptions } from '@tanstack/vue-virtual'

export type Virtualizer = TanstackVirtualizer<HTMLElement, Element>

export type Duration = 'days' | 'weeks' | 'months' | 'years'

export type DayOfWeek = 1 | 2 | 3 | 4 | 5 | 6 | 7

export type ScrollSource = 'Timeline' | 'Resources'

export interface Event extends Record<string, any> {
  id: string,
  start: string,
  end: string,
  resourceId: string | string[]
}

export interface Resource extends Record<string, any> {
  id: string,
  nOrder?: number,
  isEventDroppable?: boolean,
  resources?: Resource[]
}

export interface InternalResource {
  id: string,
  nOrder?: number,
  isGroup: false,
  isEventDroppable: boolean,
  data: Record<string, any>
}

export interface InternalResourceGroup extends Omit<InternalResource, 'isGroup'> {
  resources: InternalResource[],
  isGroup: true,
  isCollapsed: boolean,
  open: () => void,
  close: () => void,
  toggle: () => void
}

export type InternalResourceOrGroup = InternalResource | InternalResourceGroup

export interface DefaultOptions {
  unit: Duration,
  period: Duration,
  timezone: string,
  span: number,
  rowSize: number,
  daySize: number,
  dayHeadSize: number,
  overscan: OverscanOption
}

export interface BuildApiOptions {
  view?: MaybeRefOrGetter<BuildViewOptions>,
  layout?: MaybeRefOrGetter<BuildLayoutOptions>,
  events?: MaybeRefOrGetter<Event[]>,
  resources?: MaybeRefOrGetter<Resource[]>,
  callbacks?: MaybeRefOrGetter<BuildCallbacksOptions>
}

export interface BuildApiResult extends UnwrapRef<{
  elements: BuildElementsResult,
  view: ComputedRef<BuildViewResult>,
  layout: ComputedRef<BuildLayoutResult>,
  events: ComputedRef<BuildEventsResult>,
  resources: ComputedRef<BuildResourcesResult>,
  callbacks: ComputedRef<BuildCallbacksResult>,
  utils: BuildUtilsResult,
  internal: BuildInternalResult
}> {}

export interface BuildViewOptions {
  unit?: MaybeRefOrGetter<Duration | undefined>,
  period?: MaybeRefOrGetter<Duration | undefined>,
  span?: MaybeRefOrGetter<number | undefined>,
  firstDayOfWeek?: MaybeRefOrGetter<DayOfWeek | undefined>,
  date?: MaybeRefOrGetter<string | undefined>,
  timezone?: MaybeRefOrGetter<string | undefined>
}

export interface BuildViewResult {
  unit: Duration,
  period: Duration,
  start: string,
  end: string,
  timezone: string,
  span: number,
  firstDayOfWeek?: DayOfWeek,
  dates: string[]
}

export interface BuildElementsResult {
  calendar: Ref<HTMLElement>,
  timeline: Ref<HTMLElement>,
  resources: Ref<HTMLElement>,
  timelineClientWidth: Ref<number>,
  timelineScrollbarHeight: Ref<number>
}

export interface RowSizePayload {
  api: BuildApiResult,
  index: number,
  resource: InternalResourceOrGroup
}

export type RowSizeOption = (payload: RowSizePayload) => number

export interface OverscanOption {
  x: number,
  y: number
}

export type BuildLayoutOptions = {
  daySize?: MaybeRefOrGetter<number | undefined>,
  dayHeadSize?: MaybeRefOrGetter<number | undefined>,
  rowSize?: MaybeRef<number | RowSizeOption | undefined>,
  resourcesClass?: MaybeRefOrGetter<string | undefined>,
  timelineClass?: MaybeRefOrGetter<string | undefined>,
  overscan?: MaybeRefOrGetter<number | OverscanOption>
}

export interface BuildLayoutResult {
  daySize: number,
  dayHeadSize: number,
  rowSize: RowSizeOption,
  resourcesClass?: string,
  timelineClass?: string,
  overscan: OverscanOption
}

export type BuildCallbacksOptions = {
  [K in keyof BuildCallbacksResult]?: MaybeRef<BuildCallbacksResult[K]>
}

export type OnReadyCallback = (api: BuildApiResult) => void
export type OnViewCallback = (view: BuildViewResult) => void
export type OnAddEventCallback = (payload: DragDropCallbackPayload) => void
export type OnMoveEventCallback = (payload: DragDropCallbackPayload) => void
export type OnResizeEventCallback = (payload: OnResizeEventCallbackPayload) => void
export type OnBeforeDropEventCallback = (payload: DragDropCallbackPayload) => boolean

export interface BuildCallbacksResult {
  onReady: OnReadyCallback,
  onView: OnViewCallback,
  onAddEvent: OnAddEventCallback,
  onMoveEvent: OnMoveEventCallback,
  onResizeEvent: OnResizeEventCallback,
  onBeforeDropEvent: OnBeforeDropEventCallback
}

export interface BuildUtilsResult {
  getEvents: (resourceId: string, date?: string) => Event[],
  getResource: (id: string) => Resource | undefined,
  scrollToDate: (date: string, options?: ScrollToOptions) => void,
  scrollToResource: (resourceId: string, options?: ScrollToOptions) => void
}

export interface BuildInternalResult {
  id: string,
  dataTransferType: string,
  rowVirtualizer: ShallowRef<Virtualizer | undefined>,
  colVirtualizer: ShallowRef<Virtualizer | undefined>,
  scale: ComputedRef<number>,
  durations: ComputedRef<Map<string, number>>,
  width: ComputedRef<number>,
  isDragging: Ref<boolean>,
  isResizing: Ref<boolean>,
  resizeDates: Ref<Set<string>>,
  resizeResources: Ref<Set<string>>,
  collapsedResourceGroups: Ref<Set<string>>
}

export type BuildEventsResult = {
  values: Event[],
  resourceDateMap: Map<string,  Map<string, Event[]>>
}

export interface BuildResourcesResult {
  values: InternalResourceOrGroup[],
  map: Map<string, number>
}

export interface ResizeBoundary {
  id: string,
  edge: number
}

export interface DragDropNewTimesResult {
  start: string,
  end: string
}

export interface ToPayloadOptions {
  data?: object,
  event?: Event,
  times?: DragDropNewTimesResult
}

export interface DragDropCallbackPayload extends ToPayloadOptions {
  date: string,
  resource: InternalResourceOrGroup,
  view: BuildViewResult
}

export interface OnResizeEventCallbackPayload {
  event: Event,
  resource: InternalResourceOrGroup,
  resources: Resource[],
  date: string,
  dates: string[],
  view: BuildViewResult
}

export interface EventRowMeasurement {
  event: Event,
  start: number,
  duration: number
}

export interface EventRow {
  event: Event,
  start: number,
  end: number,
  size: number
}

export interface ColumnContext {
  resource: InternalResourceOrGroup,
  date: string,
  events: Event[],
  style: CSSProperties,
  isResizeOver: boolean
}

export interface ColumnHeadContext {
  date: string,
  style: CSSProperties
}

export interface RowContext {
  resource: InternalResourceOrGroup,
  events: Event[],
  style: CSSProperties
}
