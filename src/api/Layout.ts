// Libraries
import { toValue, unref } from 'vue'
// API
import DEFAULTS from './Defaults'
// Types
import type { BuildLayoutOptions, BuildLayoutResult, OverscanOption, RowSizeOption } from '../types'

export default function build(options: BuildLayoutOptions = {}): BuildLayoutResult {
  const overscan = toValue(options.overscan) ?? DEFAULTS.overscan

  return {
    rowSize: toRowSize(unref(options.rowSize) ?? DEFAULTS.rowSize),
    daySize: toValue(options.daySize) ?? DEFAULTS.daySize,
    dayHeadSize: toValue(options.dayHeadSize) ?? DEFAULTS.dayHeadSize,
    resourcesClass: toValue(options.resourcesClass),
    timelineClass: toValue(options.timelineClass),
    overscan: toOverscan(overscan)
  }
}

function toRowSize(value: RowSizeOption | number): RowSizeOption {
  if (typeof value === 'number')
    return () => value

  return value
}

function toOverscan(value: number | OverscanOption): OverscanOption {
  if (typeof value === 'number')
    return { x: value, y: value }

  return value
}
