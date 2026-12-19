import type { DefaultOptions } from '../types'

const DEFAULTS: DefaultOptions = {
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  unit: 'days',
  period: 'weeks',
  span: 1,
  daySize: 160,
  dayHeadSize: 32,
  rowSize: 48,
  overscan: { x: 0, y: 0 }
}

export default DEFAULTS
