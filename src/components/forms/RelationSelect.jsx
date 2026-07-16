import { RELATIONS } from '../../lib/relations'

/**
 * Choix de la relation sous forme de chips (groupe de radios accessible).
 * @param {{ value: string, onChange: (v: string) => void, name?: string }} props
 */
export default function RelationSelect({ value, onChange, name = 'relation' }) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium text-wine">
        Quel lien vous unit à Chanel ?
      </legend>
      <div className="flex flex-wrap gap-2">
        {RELATIONS.map((r) => {
          const selected = value === r.value
          return (
            <label
              key={r.value}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition select-none ${
                selected
                  ? 'border-wine bg-wine text-cream shadow-sm'
                  : 'border-plum/20 bg-white/50 text-plum hover:border-plum/40 hover:bg-white/80'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={r.value}
                checked={selected}
                onChange={() => onChange(r.value)}
                className="sr-only"
              />
              {r.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
