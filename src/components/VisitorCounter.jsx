import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useVisitorCount } from '../hooks/useVisitorCount'

// Suffixe ordinal français : 1er, sinon Ne.
function ordinalSuffix(n) {
  return n === 1 ? 'er' : 'e'
}

export default function VisitorCounter() {
  const { count } = useVisitorCount()
  const [display, setDisplay] = useState(0)

  // Comptage animé jusqu'à la valeur réelle une fois connue.
  useEffect(() => {
    if (count == null) return
    const controls = animate(0, count, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [count])

  if (count == null) return null

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/50 px-4 py-1.5 text-sm text-plum backdrop-blur-sm">
      <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
      <span>
        Vous êtes la{' '}
        <span className="font-semibold text-wine tabular-nums">
          {display.toLocaleString('fr-FR')}
          <sup className="ml-0.5 text-[0.7em]">{ordinalSuffix(count)}</sup>
        </span>{' '}
        personne à célébrer Chanel
      </span>
    </div>
  )
}
