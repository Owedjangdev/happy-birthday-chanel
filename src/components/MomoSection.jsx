import { useState } from 'react'
import { Check, Copy, Smartphone } from 'lucide-react'

// Un opérateur = un bloc numéro + bouton copier.
function ProviderCard({ name, number, accent }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(number)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard indisponible : on ignore silencieusement (le numéro reste lisible)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-plum/10 bg-white/60 p-6 shadow-lg shadow-plum/5 backdrop-blur-sm">
      <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: accent }} />
      <div className="mb-4 flex items-center gap-2 text-plum">
        <Smartphone className="h-4 w-4" strokeWidth={2} />
        <span className="text-sm font-medium uppercase tracking-wide">{name}</span>
      </div>
      <p className="font-display text-2xl font-medium tracking-wide text-wine tabular-nums">
        {number}
      </p>
      <button
        type="button"
        onClick={copy}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-5 py-3 text-sm font-medium text-cream transition hover:bg-plum"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" strokeWidth={2.5} />
            Numéro copié&nbsp;!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" strokeWidth={2} />
            Copier le numéro
          </>
        )}
      </button>
    </div>
  )
}

/**
 * Section Mobile Money. Chaque opérateur n'apparaît que si son numéro est renseigné.
 * @param {{ mtnNumber?: string, moovNumber?: string }} props
 */
export default function MomoSection({ mtnNumber, moovNumber }) {
  const hasMtn = Boolean(mtnNumber?.trim())
  const hasMoov = Boolean(moovNumber?.trim())

  if (!hasMtn && !hasMoov) {
    return (
      <p className="rounded-3xl border border-gold/25 bg-white/50 px-6 py-8 text-center text-plum/80 backdrop-blur-sm">
        Les coordonnées de contribution seront bientôt disponibles. Reviens un peu plus tard&nbsp;! 💛
      </p>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {hasMtn && (
        <ProviderCard name="MTN Mobile Money" number={mtnNumber.trim()} accent="#ffcc00" />
      )}
      {hasMoov && (
        <ProviderCard name="Moov Money" number={moovNumber.trim()} accent="#f36f21" />
      )}
    </div>
  )
}
