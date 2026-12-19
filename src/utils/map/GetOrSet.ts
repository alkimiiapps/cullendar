export default function getOrSet<K, V>(map: Map<K, V>, key: K, initValue: V): V {
  if (!map.has(key))
    map.set(key, initValue)

  return map.get(key) as V
}
