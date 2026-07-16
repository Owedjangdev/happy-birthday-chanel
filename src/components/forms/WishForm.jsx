import { useState } from 'react'
import { Loader2, Send } from 'lucide-react'
import { useWishes } from '../../hooks/useWishes'
import RelationSelect from './RelationSelect'
import PhotoUpload from './PhotoUpload'

const MAX_MESSAGE = 500

/**
 * Formulaire de vœu. Appelle `onSuccess(wish)` après insertion réussie
 * (la page parente s'occupe de la redirection).
 */
export default function WishForm({ onSuccess }) {
  const { createWish } = useWishes({ autoFetch: false })

  const [authorName, setAuthorName] = useState('')
  const [relation, setRelation] = useState('')
  const [message, setMessage] = useState('')
  const [file, setFile] = useState(null)

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const canSubmit =
    authorName.trim() && relation && message.trim() && !submitting

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!canSubmit) return

    setSubmitting(true)
    const { data, error } = await createWish({
      author_name: authorName.trim(),
      relation,
      message: message.trim(),
      file,
    })
    setSubmitting(false)

    if (error) {
      setError("Oups, l'envoi a échoué. Réessaie dans un instant.")
      return
    }
    onSuccess?.(data)
  }

  const inputClass =
    'w-full rounded-xl border border-plum/20 bg-white/60 px-4 py-3 text-wine placeholder-plum/40 outline-none transition focus:border-rose focus:bg-white focus:ring-2 focus:ring-rose/20'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div>
        <label htmlFor="author_name" className="mb-2 block text-sm font-medium text-wine">
          Votre nom
        </label>
        <input
          id="author_name"
          type="text"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Ex. Aïcha, Tonton Marc…"
          maxLength={80}
          className={inputClass}
          required
        />
      </div>

      <RelationSelect value={relation} onChange={setRelation} />

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-wine">
          Votre message pour Chanel
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE))}
          placeholder="Un souhait, un souvenir, quelques mots du cœur…"
          rows={5}
          className={`${inputClass} resize-none`}
          required
        />
        <p className="mt-1 text-right text-xs text-plum/50">
          {message.length}/{MAX_MESSAGE}
        </p>
      </div>

      <PhotoUpload file={file} onChange={setFile} />

      {error && (
        <p className="rounded-xl bg-rose/10 px-4 py-3 text-sm text-rose">{error}</p>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-wine px-8 py-4 text-sm font-medium text-cream shadow-lg shadow-wine/20 transition hover:bg-plum disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
            Envoi…
          </>
        ) : (
          <>
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            Envoyer mon message
          </>
        )}
      </button>
    </form>
  )
}
