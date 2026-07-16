import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { uploadEventPhoto } from '../lib/storage'

/**
 * Encapsule l'accès aux souvenirs (mur de souvenirs).
 * Même contrat que useWishes : list / create (avec upload photo) / delete.
 */
export function useMemories({ autoFetch = true } = {}) {
  const [memories, setMemories] = useState([])
  const [loading, setLoading] = useState(autoFetch)
  const [error, setError] = useState(null)

  const fetchMemories = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('memories')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setError(error)
    else setMemories(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (autoFetch) fetchMemories()
  }, [autoFetch, fetchMemories])

  const createMemory = useCallback(async ({ author_name, anecdote, file }) => {
    try {
      let photo_url = null
      if (file) photo_url = await uploadEventPhoto(file, 'memories')

      const { data, error } = await supabase
        .from('memories')
        .insert({ author_name, anecdote, photo_url })
        .select()
        .single()

      if (error) return { error }

      setMemories((prev) => [data, ...prev])
      return { data }
    } catch (err) {
      return { error: err }
    }
  }, [])

  /** Suppression réservée à l'admin (RLS : rôle authenticated). */
  const deleteMemory = useCallback(async (id) => {
    const { error } = await supabase.from('memories').delete().eq('id', id)
    if (error) return { error }
    setMemories((prev) => prev.filter((m) => m.id !== id))
    return {}
  }, [])

  return { memories, loading, error, fetchMemories, createMemory, deleteMemory }
}
