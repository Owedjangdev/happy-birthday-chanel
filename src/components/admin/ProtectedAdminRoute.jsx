import { Navigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAdminAuth } from '../../hooks/useAdminAuth'

/** Redirige vers /admin/login si aucune session admin active. */
export default function ProtectedAdminRoute({ children }) {
  const { session, loading } = useAdminAuth()

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-cream text-plum/50">
        <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.75} />
      </div>
    )
  }

  if (!session) return <Navigate to="/admin/login" replace />

  return children
}
