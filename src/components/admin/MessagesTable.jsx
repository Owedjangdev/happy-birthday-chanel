import { useState } from 'react'
import { Trash2, Loader2 } from 'lucide-react'
import { relationBadge, relationLabel } from '../../lib/relations'

export default function MessagesTable({ wishes, loading, onDelete }) {
  const [deletingId, setDeletingId] = useState(null)

  async function remove(id) {
    if (!window.confirm('Supprimer définitivement ce message ?')) return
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

  if (wishes.length === 0) {
    return <p className="py-8 text-center text-sm text-plum/50">Aucun message.</p>
  }

  return (
    <ul className="divide-y divide-plum/10">
      {wishes.map((w) => (
        <li key={w.id} className="flex items-start gap-4 py-4">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="font-medium text-wine">{w.author_name}</span>
              <span
                className={`rounded-full border px-2 py-0.5 text-xs ${relationBadge(w.relation)}`}
              >
                {relationLabel(w.relation)}
              </span>
            </div>
            <p className="text-sm text-plum/85">{w.message}</p>
          </div>
          <button
            type="button"
            onClick={() => remove(w.id)}
            disabled={deletingId === w.id}
            aria-label="Supprimer"
            className="shrink-0 rounded-full p-2 text-plum/40 transition hover:bg-rose/10 hover:text-rose disabled:opacity-50"
          >
            {deletingId === w.id ? (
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
