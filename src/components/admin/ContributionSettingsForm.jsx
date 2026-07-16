import { useEffect, useState } from 'react'
import { Loader2, Check } from 'lucide-react'

/**
 * Édition de la config cadeau (numéros MTN/Moov + activation).
 * @param {{ settings: object, onSave: Function }} props
 *   onSave = updateSettings du hook useContributionSettings.
 */
export default function ContributionSettingsForm({ settings, onSave }) {
  const [mtn, setMtn] = useState('')
  const [moov, setMoov] = useState('')
  const [enabled, setEnabled] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState(null)

  // Initialise depuis les settings dès qu'ils sont chargés.
  useEffect(() => {
    if (!settings) return
    setMtn(settings.mtn_number ?? '')
    setMoov(settings.moov_number ?? '')
    setEnabled(settings.contributions_enabled ?? true)
  }, [settings])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSaved(false)
    setSaving(true)
    const { error } = await onSave({
      mtn_number: mtn.trim() || null,
      moov_number: moov.trim() || null,
      contributions_enabled: enabled,
    })
    setSaving(false)
    if (error) {
      setError("L'enregistrement a échoué.")
      return
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inputClass =
    'w-full rounded-xl border border-plum/20 bg-white/70 px-4 py-3 text-wine placeholder-plum/40 outline-none transition focus:border-rose focus:bg-white focus:ring-2 focus:ring-rose/20'

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-plum/10 bg-white/60 p-6 shadow-sm"
    >
      <h2 className="font-display text-lg font-medium text-wine">Espace cadeau</h2>
      <p className="mb-5 text-sm text-plum/70">
        Numéros Mobile Money affichés aux visiteurs.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="mtn" className="mb-1.5 block text-sm font-medium text-wine">
            Numéro MTN
          </label>
          <input
            id="mtn"
            type="text"
            value={mtn}
            onChange={(e) => setMtn(e.target.value)}
            placeholder="Ex. 0164613861"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="moov" className="mb-1.5 block text-sm font-medium text-wine">
            Numéro Moov
          </label>
          <input
            id="moov"
            type="text"
            value={moov}
            onChange={(e) => setMoov(e.target.value)}
            placeholder="Ex. 0190413888"
            className={inputClass}
          />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 select-none">
        <span className="relative inline-flex">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="peer sr-only"
          />
          <span className="h-6 w-11 rounded-full bg-plum/25 transition peer-checked:bg-rose" />
          <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
        </span>
        <span className="text-sm text-wine">Contributions visibles sur le site</span>
      </label>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-wine px-6 py-2.5 text-sm font-medium text-cream transition hover:bg-plum disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
              Enregistrement…
            </>
          ) : (
            'Enregistrer'
          )}
        </button>
        {saved && (
          <span className="inline-flex items-center gap-1 text-sm text-rose">
            <Check className="h-4 w-4" strokeWidth={2.5} />
            Enregistré
          </span>
        )}
        {error && <span className="text-sm text-rose">{error}</span>}
      </div>
    </form>
  )
}
