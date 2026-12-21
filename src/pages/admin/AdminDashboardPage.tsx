import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Calendar,
  GraduationCap,
  Handshake,
  Heart,
  LogOut,
  Pencil,
  Plus,
  UserPlus,
  Trash2,
  Users,
  Video,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EntityForm } from './EntityForm';
import type { FieldDef } from './EntityForm';
import { cn } from '@/lib/utils';

type TableKey =
  | 'courses'
  | 'events'
  | 'partners'
  | 'alumni_profiles'
  | 'ambassadors'
  | 'ambassador_applications'
  | 'donation_tiers'
  | 'banner_videos';

const statusLabels: Record<string, string> = {
  pending: 'En attente',
  approved: 'Approuvée',
  rejected: 'Refusée',
};

const levelLabels: Record<string, string> = {
  Debutant: 'Débutant',
  Intermediaire: 'Intermédiaire',
  Avance: 'Avancé',
  Expert: 'Expert',
};

interface EntityTab {
  key: TableKey;
  label: string;
  icon: typeof GraduationCap;
  fields: FieldDef[];
  display: (row: Record<string, unknown>) => { title: string; subtitle: string; badges: string[] };
  image?: (row: Record<string, unknown>) => string | null;
}

const TABS: EntityTab[] = [
  {
    key: 'courses',
    label: 'Formations',
    icon: GraduationCap,
    fields: [
      { name: 'title', label: 'Titre', type: 'text', required: true },
      {
        name: 'image_file',
        label: 'Photo illustrative',
        type: 'file',
        accept: 'image/jpeg,image/png,image/webp',
        help: "Formats acceptés : JPG, PNG ou WebP. Taille maximale : 5 Mo. Laissez vide lors d'une modification pour conserver la photo actuelle.",
      },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'category', label: 'Catégorie', type: 'text', required: true },
      {
        name: 'level',
        label: 'Niveau',
        type: 'select',
        options: ['Debutant', 'Intermediaire', 'Avance', 'Expert'],
        optionLabels: levelLabels,
      },
      { name: 'duration', label: 'Durée', type: 'text' },
      { name: 'students', label: "Nombre d'étudiants", type: 'number' },
      { name: 'rating', label: 'Note (0-5)', type: 'number' },
      { name: 'price', label: 'Prix (ex: Gratuit, 299 EUR)', type: 'text' },
      { name: 'instructor', label: 'Formateur', type: 'text' },
      { name: 'featured', label: 'Mettre en avant', type: 'checkbox' },
      { name: 'trending', label: 'Formation Tendance du Futur', type: 'checkbox' },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.title ?? ''),
      subtitle: `${row.category ?? ''} - ${row.instructor ?? ''} - ${row.duration ?? ''}`,
      badges: [levelLabels[String(row.level ?? '')] ?? String(row.level ?? ''), String(row.price ?? '')],
    }),
    image: (row) => (typeof row.image_url === 'string' && row.image_url ? row.image_url : null),
  },
  {
    key: 'events',
    label: 'Événements',
    icon: Calendar,
    fields: [
      { name: 'title', label: 'Titre', type: 'text', required: true },
      {
        name: 'image_file',
        label: 'Photo illustrative',
        type: 'file',
        accept: 'image/jpeg,image/png,image/webp',
        help: "Formats acceptés : JPG, PNG ou WebP. Taille maximale : 5 Mo. Laissez vide lors d'une modification pour conserver la photo actuelle.",
      },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'event_date', label: 'Date', type: 'date', required: true },
      { name: 'time_label', label: 'Horaires (ex. : 14:00 - 16:00)', type: 'text' },
      { name: 'location', label: 'Lieu', type: 'text' },
      { name: 'is_online', label: 'En ligne', type: 'checkbox' },
      { name: 'attendees', label: 'Inscrits', type: 'number' },
      { name: 'max_attendees', label: 'Places', type: 'number' },
      { name: 'category', label: 'Catégorie', type: 'text' },
      {
        name: 'status',
        label: 'Statut',
        type: 'select',
        options: ['upcoming', 'past'],
        optionLabels: { upcoming: 'À venir', past: 'Passés' },
      },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.title ?? ''),
      subtitle: `${row.event_date ?? ''} - ${row.location ?? ''}`,
      badges: [String(row.category ?? ''), String(row.status ?? '')],
    }),
    image: (row) => (typeof row.image_url === 'string' && row.image_url ? row.image_url : null),
  },
  {
    key: 'partners',
    label: 'Partenaires',
    icon: Handshake,
    fields: [
      { name: 'name', label: 'Nom', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'sector', label: 'Secteur', type: 'text' },
      {
        name: 'type',
        label: 'Type',
        type: 'select',
        options: ['Entreprise', 'Institution', 'Laboratoire', 'Universite'],
        optionLabels: { Universite: 'Université' },
      },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.name ?? ''),
      subtitle: String(row.description ?? ''),
      badges: [String(row.sector ?? ''), String(row.type ?? '')],
    }),
  },
  {
    key: 'alumni_profiles',
    label: 'Marketplace (Ambassadeurs)',
    icon: Users,
    fields: [
      { name: 'name', label: 'Nom complet', type: 'text', required: true },
      { name: 'role', label: 'Métier / poste', type: 'text' },
      { name: 'promo_year', label: 'Année de promotion', type: 'text' },
      { name: 'field', label: 'Domaine', type: 'text' },
      { name: 'location', label: 'Localisation', type: 'text' },
      { name: 'quote', label: 'Citation', type: 'textarea' },
      { name: 'linkedin_url', label: 'Lien LinkedIn', type: 'text' },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.name ?? ''),
      subtitle: `${row.role ?? ''} - ${row.field ?? ''}`,
      badges: [`Promo ${row.promo_year ?? ''}`],
    }),
  },
  {
    key: 'ambassadors',
    label: 'Ambassadeurs',
    icon: Award,
    fields: [
      { name: 'name', label: 'Nom complet', type: 'text', required: true },
      { name: 'role', label: 'Métier / poste', type: 'text' },
      { name: 'promo_year', label: 'Année de promotion', type: 'text' },
      { name: 'field', label: 'Domaine', type: 'text' },
      { name: 'location', label: 'Localisation', type: 'text' },
      { name: 'quote', label: 'Citation', type: 'textarea' },
      { name: 'linkedin_url', label: 'Lien LinkedIn', type: 'text' },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.name ?? ''),
      subtitle: `${row.role ?? ''} - ${row.field ?? ''}`,
      badges: [`Promo ${row.promo_year ?? ''}`],
    }),
  },
  {
    key: 'banner_videos',
    label: 'Vidéo de la bannière',
    icon: Video,
    fields: [
      { name: 'title', label: 'Nom de la vidéo', type: 'text', required: true },
      {
        name: 'video_file',
        label: 'Fichier vidéo',
        type: 'file',
        accept: 'video/mp4,video/webm',
        help: "Formats acceptés : MP4 ou WebM. Taille maximale : 100 Mo. Laissez vide lors d'une modification pour conserver la vidéo actuelle.",
      },
      { name: 'poster_url', label: "URL de l'image de couverture (optionnelle)", type: 'text' },
      { name: 'is_active', label: 'Afficher sur la bannière', type: 'checkbox' },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.title ?? ''),
      subtitle: String(row.video_url ?? ''),
      badges: [row.is_active === true ? 'Active' : 'Désactivée'],
    }),
  },
  {
    key: 'ambassador_applications',
    label: 'Candidatures Ambassadeurs',
    icon: UserPlus,
    fields: [
      { name: 'full_name', label: 'Nom complet', type: 'text', required: true },
      { name: 'email', label: 'Adresse e-mail', type: 'text', required: true },
      { name: 'phone', label: 'Téléphone', type: 'text' },
      { name: 'promo_year', label: 'Année de promotion', type: 'text' },
      { name: 'field', label: 'Domaine', type: 'text' },
      { name: 'linkedin_url', label: 'Lien LinkedIn', type: 'text' },
      { name: 'message', label: 'Motivation', type: 'textarea' },
      {
        name: 'status',
        label: 'Statut',
        type: 'select',
        options: ['pending', 'approved', 'rejected'],
        optionLabels: statusLabels,
        required: true,
      },
    ],
    display: (row) => ({
      title: String(row.full_name ?? ''),
      subtitle: `${row.email ?? ''}${row.field ? ` - ${row.field}` : ''}${row.message ? ` - ${row.message}` : ''}`,
      badges: [statusLabels[String(row.status ?? '')] ?? String(row.status ?? '')],
    }),
  },
  {
    key: 'donation_tiers',
    label: 'Donateurs',
    icon: Heart,
    fields: [
      { name: 'name', label: 'Nom du niveau', type: 'text', required: true },
      { name: 'amount_label', label: 'Montant (ex: 50 EUR)', type: 'text' },
      { name: 'period_label', label: 'Période (ex. : / mois)', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'features', label: 'Avantages (une ligne par avantage)', type: 'list' },
      { name: 'popular', label: 'Mettre en avant (Le plus choisi)', type: 'checkbox' },
      { name: 'position', label: "Ordre d'affichage", type: 'number' },
    ],
    display: (row) => ({
      title: String(row.name ?? ''),
      subtitle: String(row.description ?? ''),
      badges: [`${row.amount_label ?? ''} ${row.period_label ?? ''}`.trim()],
    }),
  },
];

export function AdminDashboardPage() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<EntityTab>(TABS[0]);
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const load = useCallback(async (table: TableKey) => {
    setLoading(true);
    setLoadError(null);
    let query = supabase.from(table).select('*');
    if (table !== 'ambassador_applications') {
      query = query.order('position', { ascending: true });
    }
    query = query.order('created_at', { ascending: true });
    const { data, error } = await query;
    if (error) {
      setLoadError("Impossible de charger les données. Vérifiez votre connexion.");
      setRows([]);
    } else {
      setRows((data as Record<string, unknown>[]) ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load(tab.key);
  }, [tab.key, load]);

  const emptyInitial = useMemo(() => {
    const init: Record<string, unknown> = {};
    for (const field of tab.fields) {
      init[field.name] =
        field.type === 'checkbox'
          ? false
          : field.type === 'number'
            ? 0
            : field.type === 'list'
              ? []
              : field.type === 'file'
                ? null
                : '';
    }
    return init;
  }, [tab.fields]);

  const uploadCourseImage = async (file: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      return { path: '', url: '', error: "L'image doit être un fichier JPG, PNG ou WebP de 5 Mo maximum." };
    }

    const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `courses/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file, {
      contentType: file.type,
      cacheControl: '3600',
      upsert: false,
    });
    if (error) {
      return { path: '', url: '', error: "L'import de la photo a échoué. Vérifiez le fichier et réessayez." };
    }

    const { data } = supabase.storage.from('site-media').getPublicUrl(path);
    return { path, url: data.publicUrl, error: '' };
  };

  const uploadEventImage = async (file: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      return { path: '', url: '', error: "L'image doit être un fichier JPG, PNG ou WebP de 5 Mo maximum." };
    }

    const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `events/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file, {
      contentType: file.type,
      cacheControl: '3600',
      upsert: false,
    });
    if (error) {
      return { path: '', url: '', error: "L'import de la photo a échoué. Vérifiez le fichier et réessayez." };
    }

    const { data } = supabase.storage.from('site-media').getPublicUrl(path);
    return { path, url: data.publicUrl, error: '' };
  };

  const getStoragePath = (url: string, folder: string): string | null => {
    const marker = `/storage/v1/object/public/site-media/${folder}/`;
    const markerIndex = url.indexOf(marker);
    if (markerIndex === -1) return null;
    return decodeURIComponent(url.slice(markerIndex + marker.length));
  };

  const uploadBannerVideo = async (file: File) => {
    if (!['video/mp4', 'video/webm'].includes(file.type) || file.size > 100 * 1024 * 1024) {
      return { path: '', url: '', error: 'Le fichier doit être une vidéo MP4 ou WebM de 100 Mo maximum.' };
    }

    const extension = file.type === 'video/webm' ? 'webm' : 'mp4';
    const path = `banner/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file, {
      contentType: file.type,
      cacheControl: '3600',
      upsert: false,
    });
    if (error) {
      return { path: '', url: '', error: "L'import de la vidéo a échoué. Vérifiez le fichier et réessayez." };
    }

    const { data } = supabase.storage.from('site-media').getPublicUrl(path);
    return { path, url: data.publicUrl, error: '' };
  };

  const getBannerPath = (url: string): string | null => {
    const path = getStoragePath(url, 'banner');
    return path ? `banner/${path}` : null;
  };

  const getCourseImagePath = (url: string): string | null => {
    const path = getStoragePath(url, 'courses');
    return path ? `courses/${path}` : null;
  };

  const getEventImagePath = (url: string): string | null => {
    const path = getStoragePath(url, 'events');
    return path ? `events/${path}` : null;
  };

  const deactivateOtherVideos = async (id?: string) => {
    let query = supabase.from('banner_videos').update({ is_active: false }).eq('is_active', true);
    if (id) query = query.neq('id', id);
    const { error } = await query;
    return !error;
  };

  const handleCreate = async (values: Record<string, unknown>) => {
    setSubmitting(true);
    setFormError(null);
    let uploadedPath = '';
    let payload = Object.fromEntries(Object.entries(values).filter(([key]) => key !== 'video_file' && key !== 'image_file'));

    if (tab.key === 'courses' && values.image_file instanceof File) {
      const uploaded = await uploadCourseImage(values.image_file);
      if (uploaded.error) {
        setFormError(uploaded.error);
        setSubmitting(false);
        return;
      }
      uploadedPath = uploaded.path;
      payload = { ...payload, image_url: uploaded.url };
    }

    if (tab.key === 'events' && values.image_file instanceof File) {
      const uploaded = await uploadEventImage(values.image_file);
      if (uploaded.error) {
        setFormError(uploaded.error);
        setSubmitting(false);
        return;
      }
      uploadedPath = uploaded.path;
      payload = { ...payload, image_url: uploaded.url };
    }

    if (tab.key === 'banner_videos') {
      const file = values.video_file;
      if (!(file instanceof File)) {
        setFormError("Sélectionnez un fichier vidéo MP4 ou WebM avant d'enregistrer.");
        setSubmitting(false);
        return;
      }
      const uploaded = await uploadBannerVideo(file);
      if (uploaded.error) {
        setFormError(uploaded.error);
        setSubmitting(false);
        return;
      }
      uploadedPath = uploaded.path;
      payload = { ...payload, video_url: uploaded.url };
      if (payload.is_active === true && !(await deactivateOtherVideos())) {
        await supabase.storage.from('site-media').remove([uploadedPath]);
        setFormError("Impossible d'activer cette vidéo pour le moment.");
        setSubmitting(false);
        return;
      }
    }

    const { error } = await supabase.from(tab.key).insert(payload);
    if (error) {
      if (uploadedPath) await supabase.storage.from('site-media').remove([uploadedPath]);
      setFormError("L'enregistrement a échoué. Vérifiez que vous êtes connecté en tant qu'administrateur.");
      setSubmitting(false);
      return;
    }
    setCreating(false);
    setSubmitting(false);
    await load(tab.key);
  };

  const handleUpdate = async (values: Record<string, unknown>) => {
    if (!editing) return;
    setSubmitting(true);
    setFormError(null);
    let uploadedPath = '';
    let previousImagePath: string | null = null;
    let payload = Object.fromEntries(Object.entries(values).filter(([key]) => key !== 'video_file' && key !== 'image_file'));

    if (tab.key === 'courses' && values.image_file instanceof File) {
      const uploaded = await uploadCourseImage(values.image_file);
      if (uploaded.error) {
        setFormError(uploaded.error);
        setSubmitting(false);
        return;
      }
      uploadedPath = uploaded.path;
      payload = { ...payload, image_url: uploaded.url };
      previousImagePath = getCourseImagePath(String(editing.image_url ?? ''));
    }

    if (tab.key === 'events' && values.image_file instanceof File) {
      const uploaded = await uploadEventImage(values.image_file);
      if (uploaded.error) {
        setFormError(uploaded.error);
        setSubmitting(false);
        return;
      }
      uploadedPath = uploaded.path;
      payload = { ...payload, image_url: uploaded.url };
      previousImagePath = getEventImagePath(String(editing.image_url ?? ''));
    }

    if (tab.key === 'banner_videos') {
      const file = values.video_file;
      if (file instanceof File) {
        const uploaded = await uploadBannerVideo(file);
        if (uploaded.error) {
          setFormError(uploaded.error);
          setSubmitting(false);
          return;
        }
        uploadedPath = uploaded.path;
        payload = { ...payload, video_url: uploaded.url };
      }
      if (payload.is_active === true && !(await deactivateOtherVideos(editing.id as string))) {
        if (uploadedPath) await supabase.storage.from('site-media').remove([uploadedPath]);
        setFormError("Impossible d'activer cette vidéo pour le moment.");
        setSubmitting(false);
        return;
      }
    }

    const { error } = await supabase.from(tab.key).update(payload).eq('id', editing.id as string);
    if (error) {
      if (uploadedPath) await supabase.storage.from('site-media').remove([uploadedPath]);
      setFormError("La modification a échoué. Vérifiez que vous êtes connecté en tant qu'administrateur.");
      setSubmitting(false);
      return;
    }
    if (previousImagePath) await supabase.storage.from('site-media').remove([previousImagePath]);
    setEditing(null);
    setSubmitting(false);
    await load(tab.key);
  };

  const handleDelete = async (row: Record<string, unknown>) => {
    const confirmed = window.confirm('Supprimer cet élément définitivement ?');
    if (!confirmed) return;
    const { error } = await supabase.from(tab.key).delete().eq('id', row.id as string);
    if (error) {
      setLoadError('La suppression a échoué.');
      return;
    }
    if (tab.key === 'banner_videos' && typeof row.video_url === 'string') {
      const path = getBannerPath(row.video_url);
      if (path) await supabase.storage.from('site-media').remove([path]);
    }
    if (tab.key === 'courses' && typeof row.image_url === 'string' && row.image_url) {
      const path = getCourseImagePath(row.image_url);
      if (path) await supabase.storage.from('site-media').remove([path]);
    }
    if (tab.key === 'events' && typeof row.image_url === 'string' && row.image_url) {
      const path = getEventImagePath(row.image_url);
      if (path) await supabase.storage.from('site-media').remove([path]);
    }
    await load(tab.key);
  };

  return (
    <div className="min-h-[80vh] bg-muted/30 py-12">
      <div className="container-h3e">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Administration
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Gérer le contenu des sections du site.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={async () => {
              await signOut();
              navigate('/');
            }}
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t)}
              className={cn(
                'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                tab.key === t.key
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-background text-muted-foreground hover:bg-muted'
              )}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {tab.label} ({rows.length})
            </h2>
            <Button
              onClick={() => {
                setFormError(null);
                setCreating(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Ajouter
            </Button>
          </div>

          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="h-28 animate-pulse" />
                </Card>
              ))}
            </div>
          ) : loadError ? (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {loadError}
            </p>
          ) : rows.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <p className="text-lg font-medium text-foreground">Aucun élément</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Utilisez le bouton « Ajouter » pour créer le premier.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((row) => {
                const info = tab.display(row);
                return (
                  <Card key={String(row.id)} className="group hover:shadow-md">
                    <CardContent className="pt-6">
                      {tab.image?.(row) && (
                        <img
                          src={tab.image(row) as string}
                          alt=""
                          className="mb-3 h-32 w-full rounded-lg object-cover"
                        />
                      )}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold leading-snug text-foreground">{info.title}</h3>
                        <div className="flex shrink-0 gap-1">
                          <button
                            onClick={() => {
                              setFormError(null);
                              setEditing(row);
                            }}
                            aria-label="Modifier"
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(row)}
                            aria-label="Supprimer"
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{info.subtitle}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {info.badges
                          .filter((b) => b.trim().length > 0)
                          .map((badge) => (
                            <Badge key={badge} variant="outline" className="text-xs">
                              {badge}
                            </Badge>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {creating && (
        <EntityForm
          title={`Ajouter - ${tab.label}`}
          fields={tab.fields}
          initial={emptyInitial}
          submitting={submitting}
          error={formError}
          onSubmit={handleCreate}
          onClose={() => setCreating(false)}
        />
      )}

      {editing && (
        <EntityForm
          title={`Modifier - ${tab.label}`}
          fields={tab.fields.map((f) =>
            f.type === 'file' && tab.image ? { ...f, preview: tab.image(editing) } : f
          )}
          initial={editing}
          submitting={submitting}
          error={formError}
          onSubmit={handleUpdate}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
