import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

/**
 * Session admin (Supabase Auth). Un seul compte, créé manuellement.
 * Fournit la session courante + les actions de connexion / déconnexion.
 */
export function useAdminAuth() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))

    return () => subscription.unsubscribe()
  }, [])

  const signIn = (email, password) =>
    supabase.auth.signInWithPassword({ email, password })

  const signOut = () => supabase.auth.signOut()

  return { session, loading, signIn, signOut }
}
