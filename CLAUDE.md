# Happy Birthday Chanel — Socle projet

## Contexte
Plateforme événementielle web pour l'anniversaire de Chanel AKOUEHOU. Les visiteurs (sans compte) laissent des vœux, partagent des souvenirs, et peuvent optionnellement contribuer un cadeau financier via Mobile Money (numéro affiché, pas d'intégration de paiement). Chanel dispose d'un dashboard admin pour gérer messages, souvenirs et paramètres de contribution.

## Stack
- **Frontend** : React + Vite + Tailwind, React Router
- **Backend** : Supabase (PostgreSQL + API auto-générée + Auth + Storage). Pas de backend custom pour le MVP.
- **Déploiement** : frontend sur Vercel/LWS, Supabase déjà hébergé.

## Skills disponibles
Consulte le skill pertinent avant de coder la fonctionnalité correspondante :
- `.claude/skills/database-schema.md` — tables Supabase, RLS, fonctions RPC
- `.claude/skills/supabase-queries.md` — patterns de requêtes client (CRUD, upload photo, auth)
- `.claude/skills/component-structure.md` — arborescence frontend, routing, découpage composants
- `.claude/skills/admin-dashboard.md` — auth admin, protection des routes, fonctionnalités du dashboard

## Principes du projet
- Pas de création de compte pour les visiteurs. Aucune donnée sensible côté visiteur.
- Un seul compte admin (Chanel), créé manuellement dans le dashboard Supabase — pas d'inscription publique.
- Toute suppression (message, souvenir) est réservée à l'admin authentifié — appliqué via RLS, pas seulement côté UI.
- Le numéro Mobile Money est affiché tel quel (texte + bouton copier). Aucune intégration de paiement, aucune donnée bancaire traitée.
- Design moderne, chaleureux, orienté émotion (cf. `frontend-design` skill global pour la direction visuelle).
- Variables d'environnement Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) toujours en `.env`, jamais commit.

## Ordre de développement suggéré
1. Setup Supabase (tables, RLS, storage bucket, compte admin) → `database-schema.md`
2. `supabaseClient.js` + hooks de données → `supabase-queries.md`
3. Pages publiques (accueil → formulaire vœux → confirmation → cadeau, livre d'or, mur de souvenirs) → `component-structure.md`
4. Dashboard admin (login + gestion) → `admin-dashboard.md`