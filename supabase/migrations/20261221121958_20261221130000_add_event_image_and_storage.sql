/*
# Photo illustrative des événements

1. Résumé
- Ajoute une photo illustrative aux événements, gérable depuis
  l'administration, comme pour les formations.
- L'admin importe une image (JPG, PNG ou WebP, 5 Mo max) dans le formulaire
  d'événement ; elle s'affiche ensuite sur la page Événements.

2. Tables modifiées
- `events` : ajout de la colonne `image_url` (texte, vide par défaut) qui
  contient l'adresse publique de la photo de l'événement.

3. Stockage
- Bucket public `site-media` (déjà existant) : nouveau dossier `events/`
  avec lecture publique et import/remplacement/suppression réservés aux
  administrateurs vérifiés par `public.is_admin()`.

4. Sécurité
- Aucun changement de politique sur les tables : la lecture reste publique
  et l'écriture réservée aux admins (politiques existantes).

5. Notes
- Migration idempotente (ADD COLUMN IF NOT EXISTS / DROP POLICY IF EXISTS).
*/

ALTER TABLE public.events ADD COLUMN IF NOT EXISTS image_url text NOT NULL DEFAULT '';

-- Lecture publique des photos d'événements
DROP POLICY IF EXISTS "Public can read event media" ON storage.objects;
CREATE POLICY "Public can read event media" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'events'
  );

DROP POLICY IF EXISTS "Admins can upload event media" ON storage.objects;
CREATE POLICY "Admins can upload event media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'events'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can update event media" ON storage.objects;
CREATE POLICY "Admins can update event media" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'events'
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'events'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can delete event media" ON storage.objects;
CREATE POLICY "Admins can delete event media" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'events'
    AND public.is_admin()
  );
