import { motion } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Quote } from 'lucide-react'

export default function MemoryCard({ memory, index = 0 }) {
  const { author_name, anecdote, photo_url, created_at } = memory

  const when = created_at
    ? formatDistanceToNow(new Date(created_at), { addSuffix: true, locale: fr })
    : ''

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 break-inside-avoid overflow-hidden rounded-3xl border border-plum/10 bg-white/60 shadow-lg shadow-plum/5 backdrop-blur-sm"
    >
      {photo_url && (
        <img
          src={photo_url}
          alt=""
          loading="lazy"
          className="max-h-80 w-full object-cover"
        />
      )}
      <div className="p-6">
        <Quote className="mb-3 h-5 w-5 text-gold" strokeWidth={2} />
        <p className="whitespace-pre-line italic leading-relaxed text-plum/90">
          {anecdote}
        </p>
        <footer className="mt-4 flex items-center justify-between gap-3">
          <span className="font-display text-sm font-medium text-wine">
            — {author_name}
          </span>
          {when && <span className="text-xs text-plum/50">{when}</span>}
        </footer>
      </div>
    </motion.article>
  )
}
