import { Link } from 'react-router-dom'
import { LogOut, ExternalLink } from 'lucide-react'

export default function AdminLayout({ onSignOut, children }) {
  return (
    <div className="min-h-svh bg-cream">
      <header className="sticky top-0 z-20 border-b border-plum/10 bg-cream/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-plum/60">
              Happy Birthday Chanel
            </p>
            <h1 className="font-display text-xl font-medium text-wine">Tableau de bord</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-plum/20 px-4 py-2 text-sm text-plum transition hover:bg-white/60"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={2} />
              Le site
            </Link>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-wine px-4 py-2 text-sm text-cream transition hover:bg-plum"
            >
              <LogOut className="h-4 w-4" strokeWidth={2} />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  )
}
