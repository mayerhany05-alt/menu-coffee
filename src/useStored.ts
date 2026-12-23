import { useEffect, useState } from 'react'
export function useStored<T>(key: string, initial: T) {
  const [v, set] = useState<T>(() => { try { return JSON.parse(localStorage.getItem(key)!) ?? initial } catch { return initial } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch {} }, [key, v])
  return [v, set] as const
}
