import { useEffect, useState } from 'react'

/** هوك بسيط لجلب البيانات من api.ts */
export function useApi<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let alive = true
    fn()
      .then((d) => alive && setData(d))
      .catch((e: Error) => alive && setError(e))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, error, loading: !data && !error, setData }
}
