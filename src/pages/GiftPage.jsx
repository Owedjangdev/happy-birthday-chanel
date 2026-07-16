import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Gift, Loader2, Heart } from 'lucide-react'
import { useContributionSettings } from '../hooks/useContributionSettings'
import MomoSection from '../components/MomoSection'

export default function GiftPage() {
  const { settings, loading, error } = useContributionSettings()

  const disabled = !loading && (error || !settings?.contributions_enabled)

  return (
    <div className="min-h-svh bg-cream px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-plum/70 transition hover:text-rose"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Accueil
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 mt-6 text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose/15 text-rose">
            <Gift className="h-7 w-7" strokeWidth={1.75} />
          </div>
          <h1 className="font-display text-4xl font-light text-wine sm:text-5xl">
            Participer à son <span className="italic text-rose">cadeau</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-plum/80">
            Si le cœur t'en dit, tu peux contribuer via Mobile Money. Chaque geste
            compte, aucun montant n'est trop petit.
          </p>
        </motion.header>

        {loading && (
          <div className="flex justify-center py-16 text-plum/50">
            <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.75} />
          </div>
        )}

        {disabled && (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-plum/10 bg-white/50 px-6 py-12 text-center text-plum/80 backdrop-blur-sm">
            <Heart className="h-8 w-8 text-rose/60" strokeWidth={1.5} />
            <p>
              Les contributions ne sont pas ouvertes pour le moment. Ta présence et
              tes mots sont déjà le plus beau des cadeaux&nbsp;!
            </p>
            <Link
              to="/voeux"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-medium text-cream transition hover:bg-plum"
            >
              Laisser plutôt un message
            </Link>
          </div>
        )}

        {!loading && !disabled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <MomoSection
              mtnNumber={settings?.mtn_number}
              moovNumber={settings?.moov_number}
            />
            <p className="mt-6 text-center text-xs text-plum/50">
              Aucun paiement n'est traité sur ce site. Les numéros ci-dessus sont
              fournis à titre indicatif pour un envoi Mobile Money direct.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
