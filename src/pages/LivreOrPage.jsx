import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, PenLine, Loader2, BookHeart } from 'lucide-react'
import { useWishes } from '../hooks/useWishes'
import WishCard from '../components/cards/WishCard'

export default function LivreOrPage() {
  const { wishes, loading, error } = useWishes()

  return (
    <div className="min-h-svh bg-cream px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-plum/70 transition hover:text-rose"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Accueil
          </Link>
          <Link
            to="/voeux"
            className="inline-flex items-center gap-2 rounded-full bg-wine px-5 py-2.5 text-sm font-medium text-cream shadow-md shadow-wine/20 transition hover:bg-plum"
          >
            <PenLine className="h-4 w-4" strokeWidth={2} />
            Laisser un mot
          </Link>
        </div>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 mt-8 text-center"
        >
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-plum/70">
            Les mots du cœur
          </p>
          <h1 className="font-display text-4xl font-light text-wine sm:text-5xl">
            Le livre d'or de <span className="italic text-rose">Chanel</span>
          </h1>
        </motion.header>

        {loading && (
          <div className="flex justify-center py-20 text-plum/50">
            <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.75} />
          </div>
        )}

        {error && !loading && (
          <p className="rounded-2xl bg-rose/10 px-6 py-4 text-center text-rose">
            Impossible de charger les messages pour le moment.
          </p>
        )}

        {!loading && !error && wishes.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center text-plum/60">
            <BookHeart className="h-10 w-10 text-plum/30" strokeWidth={1.5} />
            <p>Aucun message pour l'instant. Sois la première personne à écrire à Chanel&nbsp;!</p>
            <Link
              to="/voeux"
              className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-medium text-cream transition hover:bg-plum"
            >
              <PenLine className="h-4 w-4" strokeWidth={2} />
              Laisser le premier mot
            </Link>
          </div>
        )}

        {!loading && !error && wishes.length > 0 && (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {wishes.map((wish, i) => (
              <WishCard key={wish.id} wish={wish} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
