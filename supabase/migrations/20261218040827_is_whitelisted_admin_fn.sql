/*
# Verification d'adresse admin pour la premiere configuration

1. Resume
- Cree la fonction `public.is_whitelisted_admin(email text)` (SECURITY DEFINER)
  qui indique si une adresse e-mail figure dans la liste blanche des
  administrateurs (table `admins`).
- Sert uniquement a la page de connexion : pour afficher le formulaire de
  premiere configuration du mot de passe aux adresses autorisees.

2. Securite
- EXECUTE accorde a anon et authenticated (la page de connexion est utilisee
  avant toute session). La fonction ne fait que renvoyer un booleen et
  n'expose pas le contenu de la table `admins`.
*/

CREATE OR REPLACE FUNCTION public.is_whitelisted_admin(email text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admins
    WHERE lower(admins.email) = lower(email)
  );
$$;

GRANT EXECUTE ON FUNCTION public.is_whitelisted_admin(text) TO anon, authenticated;