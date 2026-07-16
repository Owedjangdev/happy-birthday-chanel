import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PenLine, BookHeart, Images } from 'lucide-react'
import VisitorCounter from './VisitorCounter'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

// Pétales / étincelles décoratives flottant doucement en arrière-plan.
const petals = [
  { left: '8%', top: '18%', size: 14, delay: 0, dur: 7, color: 'text-rose-soft' },
  { left: '18%', top: '68%', size: 10, delay: 1.4, dur: 8, color: 'text-gold-soft' },
  { left: '82%', top: '22%', size: 12, delay: 0.8, dur: 6.5, color: 'text-gold-soft' },
  { left: '88%', top: '62%', size: 16, delay: 2.1, dur: 9, color: 'text-rose-soft' },
  { left: '72%', top: '80%', size: 9, delay: 1.1, dur: 7.5, color: 'text-petal' },
  { left: '30%', top: '12%', size: 8, delay: 0.4, dur: 6, color: 'text-petal' },
]

export default function Hero() {
  return (
    <section className="grain relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      {/* Fond : dégradé maillé blush + or */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 55% at 20% 15%, rgba(217,120,145,0.35), transparent 60%),' +
            'radial-gradient(55% 50% at 85% 20%, rgba(224,179,82,0.30), transparent 60%),' +
            'radial-gradient(70% 60% at 50% 100%, rgba(192,77,106,0.22), transparent 65%),' +
            'linear-gradient(180deg, #fbf3ea 0%, #f6e6dc 100%)',
        }}
      />

      {/* Étincelles flottantes */}
      {petals.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute ${p.color}`}
          style={{ left: p.left, top: p.top }}
          animate={{ y: [0, -18, 0], opacity: [0.5, 1, 0.5], rotate: [0, 20, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c1.2 6.6 4.2 9.6 12 12-7.8 2.4-10.8 5.4-12 12-1.2-6.6-4.2-9.6-12-12 7.8-2.4 10.8-5.4 12-12z" />
          </svg>
        </motion.span>
      ))}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex max-w-3xl flex-col items-center gap-7"
      >
        <motion.p
          variants={item}
          className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-plum/80"
        >
          <span className="h-px w-8 bg-gold/60" />
          Un jour à célébrer
          <span className="h-px w-8 bg-gold/60" />
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-light leading-[1.05] tracking-tight text-wine sm:text-7xl"
        >
          Joyeux anniversaire,
          <br />
          <span className="italic text-rose">Chanel</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="max-w-xl text-lg leading-relaxed text-plum/90"
        >
          Aujourd'hui, on célèbre une personne précieuse. Laisse-lui un mot, un
          souvenir, un éclat de rire — de quoi remplir sa journée de tendresse.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/voeux"
            className="group inline-flex items-center gap-2 rounded-full bg-wine px-7 py-3.5 text-sm font-medium text-cream shadow-lg shadow-wine/20 transition hover:bg-plum hover:shadow-xl hover:shadow-plum/25"
          >
            <PenLine className="h-4 w-4 transition-transform group-hover:-rotate-12" strokeWidth={2} />
            Laisser un message
          </Link>
          <Link
            to="/livre-or"
            className="inline-flex items-center gap-2 rounded-full border border-plum/25 bg-white/40 px-6 py-3.5 text-sm font-medium text-plum backdrop-blur-sm transition hover:border-plum/50 hover:bg-white/70"
          >
            <BookHeart className="h-4 w-4" strokeWidth={2} />
            Livre d'or
          </Link>
          <Link
            to="/souvenirs"
            className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-medium text-plum/80 underline-offset-4 transition hover:text-rose hover:underline"
          >
            <Images className="h-4 w-4" strokeWidth={2} />
            Mur de souvenirs
          </Link>
        </motion.div>

        <motion.div variants={item} className="pt-6">
          <VisitorCounter />
        </motion.div>
      </motion.div>
    </section>
  )
}
