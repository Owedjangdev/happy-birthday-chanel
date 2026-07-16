import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

/**
 * Lit la ligne unique de `contribution_settings` (config cadeau).
 * `updateSettings` est réservé à l'admin (RLS : rôle authenticated).
 */
export function useContributionSettings() {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchSettings = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('contribution_settings')
      .select('*')
      .single()

    if (error) setError(error)
    else setSettings(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchSettings()
  }, [fetchSettings])

  const updateSettings = useCallback(
    async ({ mtn_number, moov_number, contributions_enabled }) => {
      if (!settings?.id) return { error: new Error('Aucune ligne de config à mettre à jour.') }

      const { data, error } = await supabase
        .from('contribution_settings')
        .update({
          mtn_number,
          moov_number,
          contributions_enabled,
          updated_at: new Date().toISOString(),
        })
        .eq('id', settings.id)
        .select()
        .single()

      if (error) return { error }
      setSettings(data)
      return { data }
    },
    [settings?.id]
  )

  return { settings, loading, error, fetchSettings, updateSettings }
}
