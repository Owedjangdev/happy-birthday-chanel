import { useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import PhotoUpload from './PhotoUpload'

const MAX_ANECDOTE = 600

/**
 * Formulaire d'ajout de souvenir.
 * @param {{ createMemory: Function, onSuccess?: Function }} props
 *   `createMemory` est fourni par la page (état partagé avec la galerie).
 */
export default function MemoryForm({ createMemory, onSuccess }) {
  const [authorName, setAuthorName] = useState('')
  const [anecdote, setAnecdote] = useState('')
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const canSubmit = authorName.trim() && anecdote.trim() && !submitting

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!canSubmit) return

    setSubmitting(true)
    const { error } = await createMemory({
      author_name: authorName.trim(),
      anecdote: anecdote.trim(),
      file,
    })
    setSubmitting(false)

    if (error) {
      setError("L'ajout a échoué. Réessaie dans un instant.")
      return
    }
    // Réinitialiser le formulaire pour un éventuel nouveau souvenir.
    setAuthorName('')
    setAnecdote('')
    setFile(null)
    onSuccess?.()
  }

  const inputClass =
    'w-full rounded-xl border border-plum/20 bg-white/70 px-4 py-3 text-wine placeholder-plum/40 outline-none transition focus:border-rose focus:bg-white focus:ring-2 focus:ring-rose/20'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="mem_author" className="mb-2 block text-sm font-medium text-wine">
          Votre nom
        </label>
        <input
          id="mem_author"
          type="text"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Ex. Grand frère Yao…"
          maxLength={80}
          className={inputClass}
          required
        />
      </div>

      <div>
        <label htmlFor="mem_anecdote" className="mb-2 block text-sm font-medium text-wine">
          Votre souvenir avec Chanel
        </label>
        <textarea
          id="mem_anecdote"
          value={anecdote}
          onChange={(e) => setAnecdote(e.target.value.slice(0, MAX_ANECDOTE))}
          placeholder="Une anecdote, un fou rire, un moment inoubliable…"
          rows={4}
          className={`${inputClass} resize-none`}
          required
        />
        <p className="mt-1 text-right text-xs text-plum/50">
          {anecdote.length}/{MAX_ANECDOTE}
        </p>
      </div>

      <PhotoUpload file={file} onChange={setFile} />

      {error && (
        <p className="rounded-xl bg-rose/10 px-4 py-3 text-sm text-rose">{error}</p>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-wine px-7 py-3.5 text-sm font-medium text-cream shadow-lg shadow-wine/20 transition hover:bg-plum disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
            Ajout…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" strokeWidth={2} />
            Partager ce souvenir
          </>
        )}
      </button>
    </form>
  )
}
