import { ColumnKey } from "./Inject/keys"
import useInject from "./Inject"

export default function useColumn() {
  return useInject(ColumnKey)
}
