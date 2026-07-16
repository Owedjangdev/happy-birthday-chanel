# Skill : Structure Frontend & Routing

## Arborescence
```
src/
├── pages/
│   ├── HomePage.jsx            # hero, compteur visiteurs, CTA
│   ├── WishFormPage.jsx        # formulaire de vœux
│   ├── ConfirmationPage.jsx    # merci + question cadeau (Oui/Non)
│   ├── GiftPage.jsx            # affichage MTN / Moov si contributions_enabled
│   ├── LivreOrPage.jsx         # liste publique des vœux
│   ├── SouvenirsPage.jsx       # galerie + formulaire d'ajout de souvenir
│   ├── admin/
│   │   ├── AdminLoginPage.jsx
│   │   └── AdminDashboardPage.jsx
├── components/
│   ├── Hero.jsx
│   ├── VisitorCounter.jsx
│   ├── forms/
│   │   ├── WishForm.jsx
│   │   ├── RelationSelect.jsx
│   │   ├── MemoryForm.jsx
│   │   └── PhotoUpload.jsx
│   ├── cards/
│   │   ├── WishCard.jsx
│   │   └── MemoryCard.jsx
│   ├── MomoSection.jsx
│   └── admin/
│       ├── AdminLayout.jsx
│       ├── MessagesTable.jsx
│       ├── MemoriesTable.jsx
│       ├── ContributionSettingsForm.jsx
│       └── StatsPanel.jsx
├── hooks/
│   ├── useWishes.js
│   ├── useMemories.js
│   ├── useContributionSettings.js
│   ├── useStats.js
│   └── useAdminAuth.js
├── lib/
│   └── supabaseClient.js
├── App.jsx
└── main.jsx
```

## Routing (React Router)
```
/                    → HomePage
/voeux               → WishFormPage
/confirmation        → ConfirmationPage
/cadeau              → GiftPage
/livre-or            → LivreOrPage
/souvenirs           → SouvenirsPage
/admin/login         → AdminLoginPage
/admin               → AdminDashboardPage (protégée)
```

## Route protégée admin
```jsx
function ProtectedAdminRoute({ children }) {
  const { session, loading } = useAdminAuth()
  if (loading) return <Spinner />
  if (!session) return <Navigate to="/admin/login" replace />
  return children
}
```

## Parcours visiteur (flow d'état, pas juste des routes indépendantes)
`HomePage` → clic "Laisser un message" → `WishFormPage` → soumission (insert Supabase) → redirection `ConfirmationPage` → clic "Oui 🎁" → `GiftPage` (affiche MomoSection si activé) ; clic "Non" → retour `HomePage` ou écran de remerciement simple.

## Notes de design
- `WishCard` affiche : nom, badge coloré selon `relation`, message, photo si présente, date relative (ex: "il y a 2h").
- `MemoryCard` : nom, anecdote, photo si présente, date.
- `MomoSection` : deux blocs distincts MTN / Moov, chacun avec numéro + bouton copier ; masqué entièrement si `contributions_enabled = false`.
- Respecter la direction visuelle définie dans le skill `frontend-design` global (pas de composants génériques non stylés).