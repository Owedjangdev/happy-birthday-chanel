import { MessageCircleHeart, Images, Eye } from 'lucide-react'

function Tile({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-plum/10 bg-white/60 p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/12 text-rose">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <div>
        <p className="font-display text-2xl font-medium text-wine tabular-nums">
          {value ?? '—'}
        </p>
        <p className="text-sm text-plum/70">{label}</p>
      </div>
    </div>
  )
}

export default function StatsPanel({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Tile icon={MessageCircleHeart} label="Vœux" value={stats?.wishes} />
      <Tile icon={Images} label="Souvenirs" value={stats?.memories} />
      <Tile icon={Eye} label="Visites" value={stats?.visits} />
    </div>
  )
}
