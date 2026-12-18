/*
# Photo illustrative des formations

1. Résumé
- Ajoute une photo illustrative aux formations, gérable depuis l'administration.
- L'admin importe une image (JPG, PNG ou WebP, 5 Mo max) dans le formulaire
  de formation ; elle s'affiche ensuite sur la page Formations et sur la
  page d'accueil.

2. Tables modifiées
- `courses` : ajout de la colonne `image_url` (texte, vide par défaut) qui
  contient l'adresse publique de la photo de la formation.

3. Stockage
- Bucket public `site-media` (déjà existant pour la vidéo du banner) : les
  types acceptés s'élargissent aux images JPG, PNG et WebP (en plus des
  vidéos MP4 et WebM déjà autorisées).
- Nouveau dossier `courses/` : lecture publique des photos, import,
  remplacement et suppression réservés aux administrateurs vérifiés par
  `public.is_admin()`.

4. Sécurité
- Aucun changement de politique sur les tables : la lecture reste publique
  et l'écriture réservée aux admins (politiques existantes).
- Les politiques Storage existantes pour le dossier `banner/` sont conservées ;
  de nouvelles politiques ciblent uniquement le dossier `courses/`.
*/

ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS image_url text NOT NULL DEFAULT '';

UPDATE storage.buckets
SET
  allowed_mime_types = ARRAY['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/webp']::text[]
WHERE id = 'site-media';

-- Lecture publique des photos de formations
DROP POLICY IF EXISTS "Public can read course media" ON storage.objects;
CREATE POLICY "Public can read course media" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'courses'
  );

DROP POLICY IF EXISTS "Admins can upload course media" ON storage.objects;
CREATE POLICY "Admins can upload course media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'courses'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can update course media" ON storage.objects;
CREATE POLICY "Admins can update course media" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'courses'
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'courses'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can delete course media" ON storage.objects;
CREATE POLICY "Admins can delete course media" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'site-media'
    AND (storage.foldername(name))[1] = 'courses'
    AND public.is_admin()
  );