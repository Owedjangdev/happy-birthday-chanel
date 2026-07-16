import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import WishForm from '../components/forms/WishForm'

export default function WishFormPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-svh bg-cream px-6 py-12">
      <div className="mx-auto max-w-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-plum/70 transition hover:text-rose"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Accueil
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 mt-6 text-center"
        >
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-plum/70">
            Livre d'or
          </p>
          <h1 className="font-display text-4xl font-light text-wine">
            Un mot pour <span className="italic text-rose">Chanel</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-plum/80">
            Prends un instant pour lui écrire ce que tu as sur le cœur.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-plum/10 bg-white/50 p-6 shadow-xl shadow-plum/5 backdrop-blur-sm sm:p-8"
        >
          <WishForm onSuccess={() => navigate('/confirmation')} />
        </motion.div>
      </div>
    </div>
  )
}
