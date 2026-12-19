import { inject, type InjectionKey } from 'vue'

export default function useInject<T>(key: InjectionKey<T>): T {
  const value = inject(key)

  if (value === undefined)
    throw new Error('Component must be used within Cullendar')

  return value
}
