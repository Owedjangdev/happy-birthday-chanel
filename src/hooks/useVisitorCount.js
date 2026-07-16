import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

/**
 * Incrémente le compteur de visites une seule fois au montage
 * et renvoie le nouveau total.
 * Le garde `hasRun` évite le double-comptage lié au double-montage
 * de React StrictMode en développement.
 */
export function useVisitorCount() {
  const [count, setCount] = useState(null)
  const [error, setError] = useState(null)
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    supabase
      .rpc('increment_visit')
      .then(({ data, error }) => {
        if (error) setError(error)
        else setCount(data)
      })
  }, [])

  return { count, error }
}
