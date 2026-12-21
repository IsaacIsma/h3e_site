/*
# Formation Tendance du Futur

1. Résumé
- Ajoute une case « Formation Tendance du Futur » aux formations.
- Les formations cochées apparaissent dans une nouvelle section
  « Formation Tendance du Futur » sur la page Formations, entre la grille
  des formations et la partie certifications.

2. Tables modifiées
- `courses` : ajout de la colonne `trending` (booléen, faux par défaut).
  Aucune donnée existante n'est modifiée : toutes les formations restent
  non cochées jusqu'à ce que l'administrateur les coche.

3. Sécurité
- Aucun changement de politique : la lecture reste publique et l'écriture
  réservée aux administrateurs (politiques existantes, déjà au niveau
  de la table).

4. Notes
- Migration idempotente (ADD COLUMN IF NOT EXISTS).
*/

ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS trending boolean NOT NULL DEFAULT false;
