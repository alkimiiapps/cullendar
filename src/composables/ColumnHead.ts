import { ColumnHeadKey } from "./Inject/keys"
import useInject from "./Inject"

export default function useColumnHead() {
  return useInject(ColumnHeadKey)
}
