import { type InjectionKey } from 'vue'
import type { BuildApiResult, ColumnContext, ColumnHeadContext, RowContext } from '../../types'

export const ApiKey: InjectionKey<BuildApiResult> = Symbol('api')

export const RowKey: InjectionKey<RowContext> = Symbol('row')

export const ColumnKey: InjectionKey<ColumnContext> = Symbol('column')

export const ColumnHeadKey: InjectionKey<ColumnHeadContext> = Symbol('column-head')
