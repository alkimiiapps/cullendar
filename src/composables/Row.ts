import { RowKey } from "./Inject/keys"
import useInject from "./Inject"

export default function useRow() {
  return useInject(RowKey)
}
