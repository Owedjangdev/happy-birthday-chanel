import { useEffect, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'

const MAX_MB = 5

/**
 * Sélecteur de photo optionnel avec aperçu.
 * @param {{ file: File|null, onChange: (f: File|null) => void }} props
 */
export default function PhotoUpload({ file, onChange }) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [localError, setLocalError] = useState(null)

  // Génère/révoque l'URL d'aperçu proprement.
  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function handleSelect(e) {
    setLocalError(null)
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/')) {
      setLocalError('Merci de choisir une image.')
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setLocalError(`Image trop lourde (max ${MAX_MB} Mo).`)
      return
    }
    onChange(f)
  }

  function clear() {
    onChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-wine">
        Une photo ? <span className="font-normal text-plum/60">(facultatif)</span>
      </span>

      {preview ? (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="Aperçu"
            className="h-32 w-32 rounded-2xl object-cover shadow-md ring-1 ring-plum/15"
          />
          <button
            type="button"
            onClick={clear}
            aria-label="Retirer la photo"
            className="absolute -right-2 -top-2 rounded-full bg-wine p-1 text-cream shadow-md transition hover:bg-plum"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-32 w-32 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-plum/25 bg-white/40 text-plum/70 transition hover:border-rose/50 hover:text-rose"
        >
          <ImagePlus className="h-6 w-6" strokeWidth={1.75} />
          <span className="text-xs">Ajouter</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleSelect}
        className="hidden"
      />
      {localError && <p className="mt-2 text-sm text-rose">{localError}</p>}
    </div>
  )
}
