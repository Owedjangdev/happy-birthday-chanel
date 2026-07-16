import { motion } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { relationBadge, relationLabel } from '../../lib/relations'

// Initiale(s) pour l'avatar de repli.
function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

export default function WishCard({ wish, index = 0 }) {
  const { author_name, relation, message, photo_url, created_at } = wish

  const when = created_at
    ? formatDistanceToNow(new Date(created_at), { addSuffix: true, locale: fr })
    : ''

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 break-inside-avoid rounded-3xl border border-plum/10 bg-white/60 p-6 shadow-lg shadow-plum/5 backdrop-blur-sm"
    >
      <header className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wine/90 font-display text-sm font-medium text-cream">
          {initials(author_name)}
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-medium text-wine">
            {author_name}
          </p>
          <span
            className={`inline-block rounded-full border px-2.5 py-0.5 text-xs ${relationBadge(relation)}`}
          >
            {relationLabel(relation)}
          </span>
        </div>
      </header>

      {photo_url && (
        <img
          src={photo_url}
          alt=""
          loading="lazy"
          className="mb-4 max-h-72 w-full rounded-2xl object-cover ring-1 ring-plum/10"
        />
      )}

      <p className="whitespace-pre-line leading-relaxed text-plum/90">{message}</p>

      {when && <p className="mt-4 text-xs text-plum/50">{when}</p>}
    </motion.article>
  )
}
