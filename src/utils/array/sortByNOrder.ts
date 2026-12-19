export default function sortByNOrder<T extends { nOrder?: number }>(arr: T[]): T[] {
  return arr.slice().sort((a, b) => (a.nOrder ?? Number.MAX_SAFE_INTEGER) - (b.nOrder ?? Number.MAX_SAFE_INTEGER))
}
