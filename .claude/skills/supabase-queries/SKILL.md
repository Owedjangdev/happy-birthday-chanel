# Skill : Supabase Queries (patterns frontend)

## Client
```js
// src/lib/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)
```

## Vœux (wishes)

**Créer un vœu**
```js
const { data, error } = await supabase
  .from('wishes')
  .insert({ author_name, relation, message, photo_url })
  .select()
  .single()
```

**Lister les vœux (livre d'or), plus récents d'abord**
```js
const { data, error } = await supabase
  .from('wishes')
  .select('*')
  .order('created_at', { ascending: false })
```

**Supprimer un vœu (admin uniquement — nécessite une session authentifiée)**
```js
const { error } = await supabase.from('wishes').delete().eq('id', wishId)
```

## Souvenirs (memories)
Mêmes patterns que `wishes`, table `memories`, colonnes `author_name`, `anecdote`, `photo_url`.

## Upload d'une photo (souvenir ou hero)
```js
const filePath = `wishes/${crypto.randomUUID()}-${file.name}`
const { error: uploadError } = await supabase.storage
  .from('event-photos')
  .upload(filePath, file)

const { data: { publicUrl } } = supabase.storage
  .from('event-photos')
  .getPublicUrl(filePath)
// publicUrl → à stocker dans photo_url
```

## Compteur de visiteurs
```js
// à appeler une fois au montage de HomePage
const { data: count } = await supabase.rpc('increment_visit')
```

## Paramètres de contribution
**Lire (page publique, espace cadeau)**
```js
const { data } = await supabase
  .from('contribution_settings')
  .select('*')
  .single()
// data.contributions_enabled → afficher ou masquer la section cadeau
```

**Modifier (admin)**
```js
const { error } = await supabase
  .from('contribution_settings')
  .update({ mtn_number, moov_number, contributions_enabled })
  .eq('id', settingsId)
```

## Statistiques (dashboard admin)
```js
const [{ count: wishCount }, { count: memoryCount }, { count: visitCount }] = await Promise.all([
  supabase.from('wishes').select('*', { count: 'exact', head: true }),
  supabase.from('memories').select('*', { count: 'exact', head: true }),
  supabase.from('site_visits').select('*', { count: 'exact', head: true }),
])
```

## Conventions
- Toujours vérifier `error` avant d'utiliser `data` — jamais de `data.x` sans check préalable.
- Les hooks (`useWishes`, `useMemories`, `useStats`) encapsulent ces requêtes, jamais d'appel Supabase direct dans un composant de présentation.
- Toute mutation (insert/update/delete) doit rafraîchir l'état local ou refetch, pas de mutation optimiste sans rollback pour ce MVP.