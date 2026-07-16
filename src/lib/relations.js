// Référentiel unique des relations (valeurs = contrainte CHECK en base).
// Réutilisé par le formulaire de vœux et les badges des WishCard.
export const RELATIONS = [
  { value: 'meilleur_ami', label: 'Meilleur·e ami·e', badge: 'bg-rose/15 text-rose border-rose/30' },
  { value: 'ami', label: 'Ami·e', badge: 'bg-rose-soft/25 text-plum border-rose/25' },
  { value: 'famille', label: 'Famille', badge: 'bg-gold-soft/25 text-wine border-gold/30' },
  { value: 'camarade', label: 'Camarade', badge: 'bg-petal/40 text-plum border-plum/20' },
  { value: 'collegue', label: 'Collègue', badge: 'bg-plum/10 text-plum border-plum/25' },
  { value: 'connaissance', label: 'Connaissance', badge: 'bg-wine/10 text-wine border-wine/20' },
]

const BY_VALUE = Object.fromEntries(RELATIONS.map((r) => [r.value, r]))

export function relationLabel(value) {
  return BY_VALUE[value]?.label ?? value
}

export function relationBadge(value) {
  return BY_VALUE[value]?.badge ?? 'bg-wine/10 text-wine border-wine/20'
}
