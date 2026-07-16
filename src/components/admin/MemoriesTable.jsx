import { useState } from 'react'
import { Trash2, Loader2 } from 'lucide-react'

export default function MemoriesTable({ memories, loading, onDelete }) {
  const [deletingId, setDeletingId] = useState(null)

  async function remove(id) {
    if (!window.confirm('Supprimer définitivement ce souvenir ?')) return
    setDeletingId(id)
    await onDelete(id)
    setDeletingId(null)
  }

  if (loading) {
    return (
      <div className="flex justify-center py-10 text-plum/40">
        <Loader2 className="h-6 w-6 animate-spin" strokeWidth={1.75} />
      </div>
    )
  }

  if (memories.length === 0) {
    return <p className="py-8 text-center text-sm text-plum/50">Aucun souvenir.</p>
  }

  return (
    <ul className="divide-y divide-plum/10">
      {memories.map((m) => (
        <li key={m.id} className="flex items-start gap-4 py-4">
          {m.photo_url && (
            <img
              src={m.photo_url}
              alt=""
              className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-plum/10"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="mb-1 font-medium text-wine">{m.author_name}</p>
            <p className="text-sm italic text-plum/85">{m.anecdote}</p>
          </div>
          <button
            type="button"
            onClick={() => remove(m.id)}
            disabled={deletingId === m.id}
            aria-label="Supprimer"
            className="shrink-0 rounded-full p-2 text-plum/40 transition hover:bg-rose/10 hover:text-rose disabled:opacity-50"
          >
            {deletingId === m.id ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
            ) : (
              <Trash2 className="h-4 w-4" strokeWidth={2} />
            )}
          </button>
        </li>
      ))}
    </ul>
  )
}
