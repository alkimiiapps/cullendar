import { App } from 'vue';
import { BuildApiResult as BuildApiResult_2 } from '..';
import { ColumnContext as ColumnContext_2 } from '..';
import { ColumnHeadContext as ColumnHeadContext_2 } from '..';
import { ComponentOptionsMixin } from 'vue';
import { ComponentProvideOptions } from 'vue';
import { ComputedRef } from 'vue';
import { default as create } from './api';
import { CSSProperties } from 'vue';
import { DefineComponent } from 'vue';
import { Event as Event_3 } from '..';
import { InternalResourceOrGroup as InternalResourceOrGroup_2 } from '../..';
import { InternalResourceOrGroup as InternalResourceOrGroup_3 } from '..';
import { MaybeRef } from 'vue';
import { MaybeRefOrGetter } from 'vue';
import { PublicProps } from 'vue';
import { Ref } from 'vue';
import { RowContext as RowContext_2 } from '..';
import { ScrollToOptions as ScrollToOptions_2 } from '@tanstack/vue-virtual';
import { ShallowRef } from 'vue';
import { UnwrapRef } from 'vue';
import { VirtualItem } from '@tanstack/virtual-core';
import { VirtualItem as VirtualItem_2 } from '@tanstack/vue-virtual';
import { Virtualizer as Virtualizer_2 } from '@tanstack/vue-virtual';

declare const __VLS_component: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {
calendarEl: HTMLDivElement;
resourcesEl: HTMLDivElement;
timelineEl: HTMLDivElement;
}, HTMLDivElement>;

declare const __VLS_component_2: DefineComponent<__VLS_Props_2, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_2> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_3: DefineComponent<__VLS_Props_3, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_3> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_4: DefineComponent<__VLS_Props_4, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_4> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_5: DefineComponent<__VLS_Props_6, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_6> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_6: DefineComponent<__VLS_Props_7, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_7> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_7: DefineComponent<__VLS_Props_8, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_8> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare type __VLS_Props = {
    cullendar: BuildApiResult;
};

declare type __VLS_Props_2 = {
    row: VirtualItem_2;
    col: VirtualItem_2;
};

declare type __VLS_Props_3 = {
    row: VirtualItem_2;
};

declare type __VLS_Props_4 = {
    cullendar: BuildApiResult;
    data: object | Event;
    dragClass?: string;
    ghostClass?: string;
};

declare type __VLS_Props_5 = {
    droppable?: boolean;
};

declare type __VLS_Props_6 = {
    event: Event_2;
};

declare type __VLS_Props_7 = {
    col: VirtualItem_2;
};

declare type __VLS_Props_8 = {
    row: VirtualItem_2;
};

declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        resource?(_: {
            api: BuildApiResult;
            row: VirtualItem;
        }): any;
        head?(_: {
            api: BuildApiResult;
            col: VirtualItem;
        }): any;
        column?(_: {
            api: BuildApiResult;
            row: VirtualItem;
            col: VirtualItem;
        }): any;
        row?(_: {
            api: BuildApiResult;
            row: VirtualItem;
        }): any;
        default?(_: {
            api: BuildApiResult;
        }): any;
    };
    refs: {
        calendarEl: HTMLDivElement;
        resourcesEl: HTMLDivElement;
        timelineEl: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};

declare function __VLS_template_2(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            resource: InternalResourceOrGroup_2;
            date: string;
            events: Event_2[];
            style: CSSProperties;
            isResizeOver: boolean;
        }): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_3(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            resource: InternalResourceOrGroup_3;
            events: Event_3[];
            style: CSSProperties;
        }): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_4(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_5(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            isResizing: boolean;
        }): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_6(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            date: string;
            style: CSSProperties;
        }): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_7(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            resource: InternalResourceOrGroup;
            events: Event_2[];
            style: CSSProperties;
            eventRows: EventRow[];
        }): any;
    };
    refs: {};
    rootEl: any;
};

declare type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;

declare type __VLS_TemplateResult_2 = ReturnType<typeof __VLS_template_2>;

declare type __VLS_TemplateResult_3 = ReturnType<typeof __VLS_template_3>;

declare type __VLS_TemplateResult_4 = ReturnType<typeof __VLS_template_4>;

declare type __VLS_TemplateResult_5 = ReturnType<typeof __VLS_template_5>;

declare type __VLS_TemplateResult_6 = ReturnType<typeof __VLS_template_6>;

declare type __VLS_TemplateResult_7 = ReturnType<typeof __VLS_template_7>;

declare type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_2<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_3<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_4<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_5<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_6<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_7<T, S> = T & {
    new (): {
        $slots: S;
    };
};

export declare interface BuildApiOptions {
    view?: MaybeRefOrGetter<BuildViewOptions>;
    layout?: MaybeRefOrGetter<BuildLayoutOptions>;
    events?: MaybeRefOrGetter<Event_2[]>;
    resources?: MaybeRefOrGetter<Resource[]>;
    callbacks?: MaybeRefOrGetter<BuildCallbacksOptions>;
}

export declare interface BuildApiResult extends UnwrapRef<{
    elements: BuildElementsResult;
    view: ComputedRef<BuildViewResult>;
    layout: ComputedRef<BuildLayoutResult>;
    events: ComputedRef<BuildEventsResult>;
    resources: ComputedRef<BuildResourcesResult>;
    callbacks: ComputedRef<BuildCallbacksResult>;
    utils: BuildUtilsResult;
    internal: BuildInternalResult;
}> {
}

export declare type BuildCallbacksOptions = {
    [K in keyof BuildCallbacksResult]?: MaybeRef<BuildCallbacksResult[K]>;
};

export declare interface BuildCallbacksResult {
    onReady: OnReadyCallback;
    onView: OnViewCallback;
    onAddEvent: OnAddEventCallback;
    onMoveEvent: OnMoveEventCallback;
    onResizeEvent: OnResizeEventCallback;
    onBeforeDropEvent: OnBeforeDropEventCallback;
}

export declare interface BuildElementsResult {
    calendar: Ref<HTMLElement>;
    timeline: Ref<HTMLElement>;
    resources: Ref<HTMLElement>;
    timelineClientWidth: Ref<number>;
    timelineScrollbarHeight: Ref<number>;
}

export declare type BuildEventsResult = {
    values: Event_2[];
    resourceDateMap: Map<string, Map<string, Event_2[]>>;
};

export declare interface BuildInternalResult {
    id: string;
    dataTransferType: string;
    rowVirtualizer: ShallowRef<Virtualizer | undefined>;
    colVirtualizer: ShallowRef<Virtualizer | undefined>;
    scale: ComputedRef<number>;
    durations: ComputedRef<Map<string, number>>;
    width: ComputedRef<number>;
    isDragging: Ref<boolean>;
    isResizing: Ref<boolean>;
    resizeDates: Ref<Set<string>>;
    resizeResources: Ref<Set<string>>;
    collapsedResourceGroups: Ref<Set<string>>;
}

export declare type BuildLayoutOptions = {
    daySize?: MaybeRefOrGetter<number | undefined>;
    dayHeadSize?: MaybeRefOrGetter<number | undefined>;
    rowSize?: MaybeRef<number | RowSizeOption | undefined>;
    resourcesClass?: MaybeRefOrGetter<string | undefined>;
    timelineClass?: MaybeRefOrGetter<string | undefined>;
    overscan?: MaybeRefOrGetter<number | OverscanOption>;
};

export declare interface BuildLayoutResult {
    daySize: number;
    dayHeadSize: number;
    rowSize: RowSizeOption;
    resourcesClass?: string;
    timelineClass?: string;
    overscan: OverscanOption;
}

export declare interface BuildResourcesResult {
    values: InternalResourceOrGroup[];
    map: Map<string, number>;
}

export declare interface BuildUtilsResult {
    getEvents: (resourceId: string, date?: string) => Event_2[];
    getResource: (id: string) => Resource | undefined;
    scrollToDate: (date: string, options?: ScrollToOptions_2) => void;
    scrollToResource: (resourceId: string, options?: ScrollToOptions_2) => void;
}

export declare interface BuildViewOptions {
    unit?: MaybeRefOrGetter<Duration | undefined>;
    period?: MaybeRefOrGetter<Duration | undefined>;
    span?: MaybeRefOrGetter<number | undefined>;
    firstDayOfWeek?: MaybeRefOrGetter<DayOfWeek | undefined>;
    date?: MaybeRefOrGetter<string | undefined>;
    timezone?: MaybeRefOrGetter<string | undefined>;
}

export declare interface BuildViewResult {
    unit: Duration;
    period: Duration;
    start: string;
    end: string;
    timezone: string;
    span: number;
    firstDayOfWeek?: DayOfWeek;
    dates: string[];
}

export declare const Column: __VLS_WithTemplateSlots_2<typeof __VLS_component_2, __VLS_TemplateResult_2["slots"]>;

export declare interface ColumnContext {
    resource: InternalResourceOrGroup;
    date: string;
    events: Event_2[];
    style: CSSProperties;
    isResizeOver: boolean;
}

export declare const ColumnDropzone: DefineComponent<__VLS_Props_5, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_5> & Readonly<{}>, {
droppable: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

export declare const ColumnHead: __VLS_WithTemplateSlots_6<typeof __VLS_component_6, __VLS_TemplateResult_6["slots"]>;

export declare interface ColumnHeadContext {
    date: string;
    style: CSSProperties;
}

export { create }

export declare const Cullendar: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;

export declare type DayOfWeek = 1 | 2 | 3 | 4 | 5 | 6 | 7;

declare const _default: {
    install: (app: App) => App<any>;
};
export default _default;

export declare interface DefaultOptions {
    unit: Duration;
    period: Duration;
    timezone: string;
    span: number;
    rowSize: number;
    daySize: number;
    dayHeadSize: number;
    overscan: OverscanOption;
}

export declare interface DragDropCallbackPayload extends ToPayloadOptions {
    date: string;
    resource: InternalResourceOrGroup;
    view: BuildViewResult;
}

export declare interface DragDropNewTimesResult {
    start: string;
    end: string;
}

declare const DragEvent_2: __VLS_WithTemplateSlots_4<typeof __VLS_component_4, __VLS_TemplateResult_4["slots"]>;
export { DragEvent_2 as DragEvent }

export declare type Duration = 'days' | 'weeks' | 'months' | 'years';

declare interface Event_2 extends Record<string, any> {
    id: string;
    start: string;
    end: string;
    resourceId: string | string[];
}
export { Event_2 as Event }

export declare interface EventRow {
    event: Event_2;
    start: number;
    end: number;
    size: number;
}

export declare interface EventRowMeasurement {
    event: Event_2;
    start: number;
    duration: number;
}

export declare interface InternalResource {
    id: string;
    nOrder?: number;
    isGroup: false;
    isEventDroppable: boolean;
    data: Record<string, any>;
}

export declare interface InternalResourceGroup extends Omit<InternalResource, 'isGroup'> {
    resources: InternalResource[];
    isGroup: true;
    isCollapsed: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
}

export declare type InternalResourceOrGroup = InternalResource | InternalResourceGroup;

export declare type OnAddEventCallback = (payload: DragDropCallbackPayload) => void;

export declare type OnBeforeDropEventCallback = (payload: DragDropCallbackPayload) => boolean;

export declare type OnMoveEventCallback = (payload: DragDropCallbackPayload) => void;

export declare type OnReadyCallback = (api: BuildApiResult) => void;

export declare type OnResizeEventCallback = (payload: OnResizeEventCallbackPayload) => void;

export declare interface OnResizeEventCallbackPayload {
    event: Event_2;
    resource: InternalResourceOrGroup;
    resources: Resource[];
    date: string;
    dates: string[];
    view: BuildViewResult;
}

export declare type OnViewCallback = (view: BuildViewResult) => void;

export declare interface OverscanOption {
    x: number;
    y: number;
}

export declare interface ResizeBoundary {
    id: string;
    edge: number;
}

export declare const ResizeHandle: __VLS_WithTemplateSlots_5<typeof __VLS_component_5, __VLS_TemplateResult_5["slots"]>;

export declare interface Resource extends Record<string, any> {
    id: string;
    nOrder?: number;
    isEventDroppable?: boolean;
    resources?: Resource[];
}

export declare const Row: __VLS_WithTemplateSlots_3<typeof __VLS_component_3, __VLS_TemplateResult_3["slots"]>;

export declare interface RowContext {
    resource: InternalResourceOrGroup;
    events: Event_2[];
    style: CSSProperties;
}

export declare type RowSizeOption = (payload: RowSizePayload) => number;

export declare interface RowSizePayload {
    api: BuildApiResult;
    index: number;
    resource: InternalResourceOrGroup;
}

export declare type ScrollSource = 'Timeline' | 'Resources';

export declare const TimelineRow: __VLS_WithTemplateSlots_7<typeof __VLS_component_7, __VLS_TemplateResult_7["slots"]>;

export declare interface ToPayloadOptions {
    data?: object;
    event?: Event_2;
    times?: DragDropNewTimesResult;
}

export declare function useApi(): BuildApiResult_2;

export declare function useColumn(): ColumnContext_2;

export declare function useColumnHead(): ColumnHeadContext_2;

export declare function useRow(): RowContext_2;

export declare type Virtualizer = Virtualizer_2<HTMLElement, Element>;

export { }
