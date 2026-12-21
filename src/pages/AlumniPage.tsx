import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  GraduationCap,
  Award,
  Linkedin,
  ArrowRight,
  Quote,
  ExternalLink,
  UserPlus,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { useTable } from '@/lib/useTable';

interface AlumniProfile {
  id: string;
  name: string;
  role: string;
  promo_year: string;
  field: string;
  location: string;
  quote: string;
  linkedin_url: string;
}

const benefits = [
  {
    icon: Users,
    title: 'Réseau professionnel',
    description: 'Connectez-vous avec 8 500+ ambassadeurs dans 45 pays. Échangez opportunités, conseils et expériences.',
  },
  {
    icon: Briefcase,
    title: "Offres d'emploi exclusives",
    description: "Accédez à des offres d'emploi et de stage partagées par nos ambassadeurs et entreprises partenaires.",
  },
  {
    icon: GraduationCap,
    title: 'Mentorat',
    description: 'Devenez mentor ou trouvez un mentor. Partagez votre expérience avec la nouvelle génération.',
  },
  {
    icon: Award,
    title: 'Événements des ambassadeurs',
    description: 'Réunions, conférences et rencontres networking réservées aux membres du réseau.',
  },
];

export function AlumniPage() {
  const { data: alumni, loading, error } = useTable<AlumniProfile>('ambassadors');
  const [showForm, setShowForm] = useState(false);
  const [formValues, setFormValues] = useState({
    full_name: '',
    email: '',
    phone: '',
    promo_year: '',
    field: '',
    linkedin_url: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const setField = (name: keyof typeof formValues, value: string) =>
    setFormValues((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);
    const { error: insertError } = await supabase
      .from('ambassador_applications')
      .insert({ ...formValues, status: 'pending' });
    if (insertError) {
      setFormError("L'envoi de votre candidature a échoué. Vérifiez votre connexion et réessayez.");
      setSubmitting(false);
      return;
    }
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <div>
      <PageHeader
        title="Réseau des ambassadeurs"
        subtitle="Rejoignez un réseau dynamique de plus de 8 500 anciens étudiants à travers le monde. Échangez, partagez et grandissez ensemble."
      />

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Avantages</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Pourquoi rejoindre le réseau ?
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="hover:shadow-md">
                <CardContent className="flex gap-4 pt-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ambassadeurs H3E */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="accent">Ambassadeurs H3E</Badge>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Les ambassadeurs H3E sont des diplômés qui portent les valeurs de l'école et
              partagent leur expérience avec la nouvelle génération. Ils animent le réseau,
              encadrent les étudiants et représentent H3E auprès des entreprises et des
              institutions partout dans le monde.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="outline">
                <a
                  href="https://educationh3e.com/crm/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ouvrir sa page d'ambassadeur
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="accent" onClick={() => setShowForm(true)}>
                <UserPlus className="h-4 w-4" />
                Devenir ambassadeur
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured alumni */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="accent">Nos diplômés</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Nos ambassadeurs
            </h2>
          </div>

          {loading ? (
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="h-64 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="mt-12 rounded-xl border border-destructive/30 bg-destructive/10 py-16 text-center">
              <p className="text-lg font-medium text-destructive">Impossible de charger les ambassadeurs</p>
              <p className="mt-1 text-sm text-muted-foreground">Veuillez réessayer plus tard.</p>
            </div>
          ) : alumni.length === 0 ? (
            <div className="mt-12 rounded-xl border border-dashed border-border bg-background py-20 text-center">
              <Users className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="font-display text-2xl font-bold text-foreground">À venir</p>
              <p className="mt-2 text-sm text-muted-foreground">Les profils de nos ambassadeurs seront présentés ici très bientôt.</p>
            </div>
          ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {alumni.map((person) => (
              <Card key={person.name} className="flex flex-col hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="flex flex-1 flex-col pt-6">
                  <Quote className="h-8 w-8 text-primary/20" />
                  <p className="mt-2 flex-1 text-sm italic leading-relaxed text-muted-foreground">
                    "{person.quote}"
                  </p>
                  <div className="mt-4 border-t border-border pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-primary text-sm font-bold text-white">
                        {person.name.split(' ').map((n) => n.charAt(0)).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-foreground">{person.name}</div>
                        <div className="text-xs text-muted-foreground">{person.role}</div>
                      </div>
                      <a
                        href={person.linkedin_url || '#'}
                        target={person.linkedin_url ? '_blank' : undefined}
                        rel={person.linkedin_url ? 'noreferrer' : undefined}
                        aria-label={`LinkedIn de ${person.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="text-xs">{person.field}</Badge>
                      <Badge variant="secondary" className="text-xs">Promo {person.promo_year}</Badge>
                      <span className="text-xs text-muted-foreground">{person.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Formulaire de candidature */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-foreground/50 p-4 py-10">
          <div className="w-full max-w-2xl rounded-2xl bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-display text-lg font-bold text-foreground">
                Devenir ambassadeur H3E
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setSubmitted(false);
                  setFormError(null);
                }}
                aria-label="Fermer"
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center px-6 py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-primary" />
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  Candidature envoyée
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Merci pour votre intérêt. Votre candidature a été enregistrée et sera
                  examinée par notre équipe. Vous serez contacté après validation.
                </p>
                <Button className="mt-6" onClick={() => setShowForm(false)}>
                  Fermer
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 px-6 py-6"
              >
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Nom complet
                  </label>
                  <Input
                    value={formValues.full_name}
                    onChange={(e) => setField('full_name', e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Adresse e-mail
                    </label>
                    <Input
                      type="email"
                      value={formValues.email}
                      onChange={(e) => setField('email', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Téléphone
                    </label>
                    <Input
                      type="tel"
                      value={formValues.phone}
                      onChange={(e) => setField('phone', e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Année de promotion
                    </label>
                    <Input
                      value={formValues.promo_year}
                      onChange={(e) => setField('promo_year', e.target.value)}
                      placeholder="ex. : 2023"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Domaine
                    </label>
                    <Input
                      value={formValues.field}
                      onChange={(e) => setField('field', e.target.value)}
                      placeholder="ex. : Informatique"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Lien LinkedIn (optionnel)
                  </label>
                  <Input
                    type="url"
                    value={formValues.linkedin_url}
                    onChange={(e) => setField('linkedin_url', e.target.value)}
                    placeholder="https://www.linkedin.com/in/..."
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Votre motivation (optionnel)
                  </label>
                  <Textarea
                    value={formValues.message}
                    onChange={(e) => setField('message', e.target.value)}
                    rows={3}
                  />
                </div>

                {formError && (
                  <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {formError}
                  </p>
                )}

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                  >
                    Annuler
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? 'Envoi...' : 'Envoyer ma candidature'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="relative overflow-hidden rounded-3xl gradient-hero px-6 py-14 text-center md:px-12 md:py-20">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-400/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                Vous êtes diplômé H3E ?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Rejoignez le réseau des ambassadeurs et restez connecté à votre communauté. C'est gratuit.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild size="xl" variant="accent">
                  <Link to="/contact">
                    Rejoindre le réseau
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
