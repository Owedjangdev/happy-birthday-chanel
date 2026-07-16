import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Gift, BookHeart } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function ConfirmationPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-cream px-6 py-12 text-center">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex max-w-lg flex-col items-center gap-6"
      >
        <motion.div
          variants={item}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-rose/15 text-rose"
        >
          <motion.span
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 16 }}
          >
            <Check className="h-8 w-8" strokeWidth={2.5} />
          </motion.span>
        </motion.div>

        <motion.h1 variants={item} className="font-display text-4xl font-light text-wine sm:text-5xl">
          Merci du fond du cœur&nbsp;!
        </motion.h1>

        <motion.p variants={item} className="text-lg leading-relaxed text-plum/85">
          Ton message rejoint le livre d'or de Chanel. 💛
        </motion.p>

        <motion.div
          variants={item}
          className="mt-2 w-full rounded-3xl border border-gold/25 bg-white/50 p-6 backdrop-blur-sm"
        >
          <p className="text-plum">
            Envie d'aller plus loin et de participer à son cadeau&nbsp;?
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/cadeau"
              className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-medium text-cream shadow-lg shadow-wine/20 transition hover:bg-plum"
            >
              <Gift className="h-4 w-4" strokeWidth={2} />
              Oui, avec plaisir
            </Link>
            <Link
              to="/livre-or"
              className="inline-flex items-center gap-2 rounded-full border border-plum/25 bg-white/40 px-6 py-3 text-sm font-medium text-plum transition hover:border-plum/50 hover:bg-white/70"
            >
              <BookHeart className="h-4 w-4" strokeWidth={2} />
              Voir le livre d'or
            </Link>
          </div>
        </motion.div>

        <motion.div variants={item}>
          <Link
            to="/"
            className="text-sm text-plum/60 underline-offset-4 transition hover:text-plum hover:underline"
          >
            Revenir à l'accueil
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
