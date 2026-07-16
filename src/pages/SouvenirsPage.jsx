import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Plus, X, Loader2, Images } from 'lucide-react'
import { useMemories } from '../hooks/useMemories'
import MemoryForm from '../components/forms/MemoryForm'
import MemoryCard from '../components/cards/MemoryCard'

export default function SouvenirsPage() {
  const { memories, loading, error, createMemory } = useMemories()
  const [formOpen, setFormOpen] = useState(false)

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
          <button
            type="button"
            onClick={() => setFormOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full bg-wine px-5 py-2.5 text-sm font-medium text-cream shadow-md shadow-wine/20 transition hover:bg-plum"
          >
            {formOpen ? (
              <>
                <X className="h-4 w-4" strokeWidth={2} />
                Fermer
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" strokeWidth={2} />
                Ajouter un souvenir
              </>
            )}
          </button>
        </div>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 mt-8 text-center"
        >
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.3em] text-plum/70">
            Instants partagés
          </p>
          <h1 className="font-display text-4xl font-light text-wine sm:text-5xl">
            Le mur de <span className="italic text-rose">souvenirs</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-plum/80">
            Vos anecdotes et vos plus belles photos avec Chanel.
          </p>
        </motion.header>

        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mx-auto mb-10 max-w-xl rounded-3xl border border-plum/10 bg-white/50 p-6 shadow-xl shadow-plum/5 backdrop-blur-sm sm:p-8">
                <MemoryForm
                  createMemory={createMemory}
                  onSuccess={() => setFormOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <div className="flex justify-center py-20 text-plum/50">
            <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.75} />
          </div>
        )}

        {error && !loading && (
          <p className="rounded-2xl bg-rose/10 px-6 py-4 text-center text-rose">
            Impossible de charger les souvenirs pour le moment.
          </p>
        )}

        {!loading && !error && memories.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center text-plum/60">
            <Images className="h-10 w-10 text-plum/30" strokeWidth={1.5} />
            <p>Aucun souvenir partagé pour l'instant. Ouvre le bal&nbsp;!</p>
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-medium text-cream transition hover:bg-plum"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
              Ajouter le premier souvenir
            </button>
          </div>
        )}

        {!loading && !error && memories.length > 0 && (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {memories.map((memory, i) => (
              <MemoryCard key={memory.id} memory={memory} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
