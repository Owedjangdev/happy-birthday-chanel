import { Link } from 'react-router-dom'
import Hero from '../components/Hero'

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      {/* Accès admin discret */}
      <Link
        to="/admin/login"
        className="fixed bottom-4 right-4 z-20 text-xs text-plum/40 underline-offset-4 transition hover:text-plum hover:underline"
      >
        Espace admin
      </Link>
    </div>
  )
}
