import { useAdminAuth } from '../../hooks/useAdminAuth'
import { useStats } from '../../hooks/useStats'
import { useWishes } from '../../hooks/useWishes'
import { useMemories } from '../../hooks/useMemories'
import { useContributionSettings } from '../../hooks/useContributionSettings'
import AdminLayout from '../../components/admin/AdminLayout'
import StatsPanel from '../../components/admin/StatsPanel'
import ContributionSettingsForm from '../../components/admin/ContributionSettingsForm'
import MessagesTable from '../../components/admin/MessagesTable'
import MemoriesTable from '../../components/admin/MemoriesTable'

function Section({ title, count, children }) {
  return (
    <section className="mt-8 rounded-2xl border border-plum/10 bg-white/50 p-6 shadow-sm">
      <h2 className="mb-1 font-display text-lg font-medium text-wine">
        {title}
        {typeof count === 'number' && (
          <span className="ml-2 text-sm font-normal text-plum/50">({count})</span>
        )}
      </h2>
      {children}
    </section>
  )
}

export default function AdminDashboardPage() {
  const { signOut } = useAdminAuth()
  const { stats } = useStats()
  const { wishes, loading: wLoading, deleteWish } = useWishes()
  const { memories, loading: mLoading, deleteMemory } = useMemories()
  const { settings, updateSettings } = useContributionSettings()

  return (
    <AdminLayout onSignOut={signOut}>
      <StatsPanel stats={stats} />

      <div className="mt-8">
        <ContributionSettingsForm settings={settings} onSave={updateSettings} />
      </div>

      <Section title="Messages (livre d'or)" count={wishes.length}>
        <MessagesTable wishes={wishes} loading={wLoading} onDelete={deleteWish} />
      </Section>

      <Section title="Souvenirs" count={memories.length}>
        <MemoriesTable memories={memories} loading={mLoading} onDelete={deleteMemory} />
      </Section>
    </AdminLayout>
  )
}
