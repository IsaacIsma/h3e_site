import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Filter,
  Linkedin,
  MapPin,
  Quote,
  Search,
  Users,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTable } from '@/lib/useTable';
import { cn } from '@/lib/utils';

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

export function MarketplacePage() {
  const { data: alumniProfiles, loading, error } = useTable<AlumniProfile>('alumni_profiles');
  const [search, setSearch] = useState('');
  const [field, setField] = useState('Tous');

  const fields = useMemo(
    () => ['Tous', ...new Set(alumniProfiles.map((profile) => profile.field))],
    [alumniProfiles]
  );

  const filteredProfiles = useMemo(() => {
    const normalizedSearch = search.toLowerCase();
    return alumniProfiles.filter((profile) => {
      const matchesSearch = [profile.name, profile.role, profile.field, profile.location]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch);
      const matchesField = field === 'Tous' || profile.field === field;
      return matchesSearch && matchesField;
    });
  }, [alumniProfiles, field, search]);

  return (
    <div>
      <PageHeader
        title="Ambassadeurs à l'honneur"
        subtitle="Découvrez les parcours, les expertises et les réussites des talents formés par H3E."
      >
        <Badge variant="accent">
          <Users className="h-3.5 w-3.5" />
          Talents H3E
        </Badge>
      </PageHeader>

      {!loading && alumniProfiles.length > 0 && (
      <section className="border-b border-border bg-background py-6">
        <div className="container-h3e">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher un ambassadeur, un métier ou un domaine..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              {fields.map((item) => (
                <button
                  key={item}
                  onClick={() => setField(item)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                    field === item
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-background text-muted-foreground hover:bg-muted'
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container-h3e">
          {alumniProfiles.length > 0 && (
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-accent">La communauté H3E</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Des parcours qui inspirent
              </h2>
            </div>
            <Badge variant="outline">{filteredProfiles.length} profils</Badge>
          </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="h-64 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 py-16 text-center">
              <p className="text-lg font-medium text-destructive">Impossible de charger les profils</p>
              <p className="mt-1 text-sm text-muted-foreground">Veuillez réessayer plus tard.</p>
            </div>
          ) : alumniProfiles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background py-20 text-center">
              <Users className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="font-display text-2xl font-bold text-foreground">À venir</p>
              <p className="mt-2 text-sm text-muted-foreground">Les profils de nos ambassadeurs seront présentés ici très bientôt.</p>
            </div>
          ) : filteredProfiles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-background py-20 text-center">
              <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="text-lg font-medium text-foreground">Aucun ambassadeur trouvé</p>
              <p className="mt-1 text-sm text-muted-foreground">Essayez un autre nom ou domaine.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProfiles.map((profile) => (
                <Card key={profile.id} className="group flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl">
                  <CardContent className="flex flex-1 flex-col pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-primary text-lg font-bold text-white">
                        {profile.name.split(' ').map((part) => part.charAt(0)).join('')}
                      </div>
                      <a
                        href={profile.linkedin_url || '#'}
                        target={profile.linkedin_url ? '_blank' : undefined}
                        rel={profile.linkedin_url ? 'noreferrer' : undefined}
                        aria-label={`LinkedIn de ${profile.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </div>
                    <Quote className="mt-5 h-7 w-7 text-primary/20" />
                    <p className="mt-2 flex-1 text-sm italic leading-relaxed text-muted-foreground">"{profile.quote}"</p>
                    <div className="mt-5 border-t border-border pt-4">
                      <h3 className="font-display font-semibold text-foreground">{profile.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{profile.role}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="text-xs">{profile.field}</Badge>
                        <Badge variant="secondary" className="text-xs">Promo {profile.promo_year}</Badge>
                      </div>
                      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        {profile.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-h3e">
          <div className="relative overflow-hidden rounded-3xl gradient-hero px-6 py-14 text-center md:px-12 md:py-20">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <Award className="mx-auto h-10 w-10 text-white" />
              <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">Vous êtes ambassadeur H3E ?</h2>
              <p className="mt-4 text-lg text-white/80">Rejoignez le réseau et faites connaître votre parcours à toute la communauté.</p>
              <Button asChild size="lg" variant="accent" className="mt-8">
                <Link to="/alumni">
                  Rejoindre le réseau
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
