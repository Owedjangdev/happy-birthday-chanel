import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { uploadEventPhoto } from '../lib/storage'

/**
 * Encapsule l'accès aux vœux (livre d'or).
 * @param {{ autoFetch?: boolean }} options  autoFetch=false pour les pages
 *   qui n'ont besoin que de créer un vœu (ex: formulaire).
 */
export function useWishes({ autoFetch = true } = {}) {
  const [wishes, setWishes] = useState([])
  const [loading, setLoading] = useState(autoFetch)
  const [error, setError] = useState(null)

  const fetchWishes = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('wishes')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setError(error)
    else setWishes(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (autoFetch) fetchWishes()
  }, [autoFetch, fetchWishes])

  /**
   * Crée un vœu, en uploadant d'abord la photo si fournie.
   * @param {{ author_name, relation, message, file?: File|null }} input
   * @returns {Promise<{ data?, error? }>}
   */
  const createWish = useCallback(async ({ author_name, relation, message, file }) => {
    try {
      let photo_url = null
      if (file) photo_url = await uploadEventPhoto(file, 'wishes')

      const { data, error } = await supabase
        .from('wishes')
        .insert({ author_name, relation, message, photo_url })
        .select()
        .single()

      if (error) return { error }

      // Rafraîchir l'état local (le vœu le plus récent en tête).
      setWishes((prev) => [data, ...prev])
      return { data }
    } catch (err) {
      return { error: err }
    }
  }, [])

  /** Suppression réservée à l'admin (RLS : rôle authenticated). */
  const deleteWish = useCallback(async (id) => {
    const { error } = await supabase.from('wishes').delete().eq('id', id)
    if (error) return { error }
    setWishes((prev) => prev.filter((w) => w.id !== id))
    return {}
  }, [])

  return { wishes, loading, error, fetchWishes, createWish, deleteWish }
}
