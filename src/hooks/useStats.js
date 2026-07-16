import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

/** Compteurs du dashboard : vœux, souvenirs, visites. */
export function useStats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchStats = useCallback(async () => {
    setLoading(true)
    const [w, m, v] = await Promise.all([
      supabase.from('wishes').select('*', { count: 'exact', head: true }),
      supabase.from('memories').select('*', { count: 'exact', head: true }),
      supabase.from('site_visits').select('*', { count: 'exact', head: true }),
    ])
    setStats({
      wishes: w.count ?? 0,
      memories: m.count ?? 0,
      visits: v.count ?? 0,
    })
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  return { stats, loading, refetch: fetchStats }
}
