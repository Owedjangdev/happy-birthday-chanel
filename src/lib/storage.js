import { supabase } from './supabaseClient'

const BUCKET = 'event-photos'

/**
 * Upload une image dans le bucket public `event-photos` et renvoie son URL publique.
 * @param {File} file  fichier image
 * @param {string} folder  sous-dossier logique ('wishes' | 'memories')
 * @returns {Promise<string>} URL publique à stocker dans `photo_url`
 */
export async function uploadEventPhoto(file, folder = 'wishes') {
  const safeName = file.name.replace(/[^\w.\-]/g, '_')
  const filePath = `${folder}/${crypto.randomUUID()}-${safeName}`

  const { error } = await supabase.storage.from(BUCKET).upload(filePath, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw error

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(filePath)

  return publicUrl
}
