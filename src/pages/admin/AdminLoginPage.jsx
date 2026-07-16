import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Loader2, ArrowLeft } from 'lucide-react'
import { useAdminAuth } from '../../hooks/useAdminAuth'

export default function AdminLoginPage() {
  const { session, loading: authLoading, signIn } = useAdminAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  // Déjà connectée → aller directement au dashboard.
  useEffect(() => {
    if (!authLoading && session) navigate('/admin', { replace: true })
  }, [authLoading, session, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const { error } = await signIn(email.trim(), password)
    setSubmitting(false)
    if (error) {
      setError('Identifiants incorrects.')
      return
    }
    navigate('/admin', { replace: true })
  }

  const inputClass =
    'w-full rounded-xl border border-plum/20 bg-white/70 px-4 py-3 text-wine placeholder-plum/40 outline-none transition focus:border-rose focus:bg-white focus:ring-2 focus:ring-rose/20'

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-cream px-6 py-12">
      <div className="w-full max-w-sm">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-plum/70 transition hover:text-rose"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Retour au site
        </Link>

        <div className="rounded-3xl border border-plum/10 bg-white/50 p-8 shadow-xl shadow-plum/5 backdrop-blur-sm">
          <div className="mb-6 flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-wine text-cream">
              <Lock className="h-5 w-5" strokeWidth={2} />
            </div>
            <h1 className="font-display text-2xl font-medium text-wine">Espace admin</h1>
            <p className="text-sm text-plum/70">Réservé à Chanel.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Adresse e-mail"
              autoComplete="email"
              className={inputClass}
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              autoComplete="current-password"
              className={inputClass}
              required
            />

            {error && (
              <p className="rounded-xl bg-rose/10 px-4 py-2.5 text-sm text-rose">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-medium text-cream transition hover:bg-plum disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  Connexion…
                </>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
