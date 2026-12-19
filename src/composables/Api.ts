import { ApiKey } from "./Inject/keys"
import useInject from "./Inject"

export default function useApi() {
  return useInject(ApiKey)
}
