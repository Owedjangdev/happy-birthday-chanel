-- ============================================================================
--  Happy Birthday Chanel — Numéros Mobile Money (contribution cadeau)
--  À coller dans : Supabase Dashboard → SQL Editor → Run
--  (Modifie la ligne unique de contribution_settings.)
-- ============================================================================

update contribution_settings
set mtn_number  = '0164613861',   -- MTN Mobile Money
    moov_number = '0190413888',   -- Moov Money
    contributions_enabled = true,
    updated_at = now();

-- Vérification : doit afficher les deux numéros.
select mtn_number, moov_number, contributions_enabled from contribution_settings;
