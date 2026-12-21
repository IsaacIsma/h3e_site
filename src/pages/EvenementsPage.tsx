import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Video,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useTable, formatDateLabel } from '@/lib/useTable';
import { cn } from '@/lib/utils';

interface EventItem {
  id: string;
  title: string;
  description: string;
  event_date: string;
  time_label: string;
  location: string;
  is_online: boolean;
  attendees: number;
  max_attendees: number;
  category: string;
  status: 'upcoming' | 'past';
  image_url?: string;
}

const categoryLabels: Record<string, string> = {
  Conference: 'Conférence',
  Atelier: 'Atelier',
  Webinaire: 'Webinaire',
  Hackathon: 'Hackathon',
  Rencontre: 'Rencontre',
  Forum: 'Forum',
  Ceremonie: 'Cérémonie',
};

const categoryColors: Record<string, string> = {
  Conference: 'default',
  Atelier: 'accent',
  Webinaire: 'secondary',
  Hackathon: 'warning',
  Rencontre: 'success',
  Forum: 'default',
  Ceremonie: 'destructive',
};

export function EvenementsPage() {
  const { data: events, loading, error } = useTable<EventItem>('events');
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  const filtered = useMemo(
    () =>
      events
        .filter((e) => e.status === tab)
        .sort((a, b) => a.event_date.localeCompare(b.event_date)),
    [events, tab]
  );

  return (
    <div>
      <PageHeader
        title="Événements"
        subtitle="Conférences, webinaires, ateliers et hackathons. Participez aux événements H3E et enrichissez votre parcours."
      />

      <section className="border-b border-border bg-background py-4">
        <div className="container-h3e">
          <div className="flex items-center gap-2">
            {(['upcoming', 'past'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  tab === t
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted'
                )}
              >
                {t === 'upcoming' ? 'À venir' : 'Passés'}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-h3e">
          {/* Featured upcoming event */}
          {tab === 'upcoming' && filtered[0] && (
            <Card className="mb-8 overflow-hidden border-primary/20 hover:shadow-lg">
              <div className="grid md:grid-cols-2">
                <div className="gradient-hero p-8 md:p-10">
                  {filtered[0].image_url && (
                    <img
                      src={filtered[0].image_url}
                      alt={filtered[0].title}
                      className="mb-6 h-48 w-full rounded-xl object-cover"
                    />
                  )}
                  <Badge className="border-white/20 bg-white/10 text-white backdrop-blur">
                    À la une
                  </Badge>
                  <h2 className="mt-4 font-display text-2xl font-bold text-white md:text-3xl">
                    {filtered[0].title}
                  </h2>
                  <p className="mt-3 text-white/80">{filtered[0].description}</p>
                  <div className="mt-6 flex flex-col gap-3 text-sm text-white/90">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {formatDateLabel(filtered[0].event_date)}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {filtered[0].time_label}
                    </span>
                    <span className="flex items-center gap-2">
                      {filtered[0].is_online ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                      {filtered[0].location}
                    </span>
                  </div>
                  <Button asChild size="lg" variant="accent" className="mt-6">
                    <Link to="/contact">
                      <Plus className="h-4 w-4" />
                      S'inscrire
                    </Link>
                  </Button>
                </div>
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-muted/50 p-4">
                      <div className="text-2xl font-bold text-primary">{filtered[0].attendees}</div>
                      <div className="text-xs text-muted-foreground">Inscrits</div>
                    </div>
                    <div className="rounded-xl bg-muted/50 p-4">
                      <div className="text-2xl font-bold text-primary">{filtered[0].max_attendees}</div>
                      <div className="text-xs text-muted-foreground">Places</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                      <span>Remplissage</span>
                      <span>{Math.round((filtered[0].attendees / filtered[0].max_attendees) * 100)}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full gradient-primary transition-all"
                        style={{ width: `${(filtered[0].attendees / filtered[0].max_attendees) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="h-56 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 py-16 text-center">
              <p className="text-lg font-medium text-destructive">Impossible de charger les événements</p>
              <p className="mt-1 text-sm text-muted-foreground">Veuillez réessayer plus tard.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-20 text-center">
              <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="text-lg font-medium text-foreground">
                {tab === 'upcoming' ? 'Aucun événement à venir' : 'Aucun événement passé'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {(tab === 'upcoming' ? filtered.slice(1) : filtered).map((event) => (
              <Card key={event.id} className="group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg">
                {event.image_url && (
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <CardContent className="flex flex-1 flex-col pt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant={categoryColors[event.category] as 'default' | 'accent' | 'secondary' | 'warning' | 'success' | 'destructive'}>
                      {categoryLabels[event.category] ?? event.category}
                    </Badge>
                    {event.is_online ? (
                      <Badge variant="outline">
                        <Video className="h-3 w-3" />
                        En ligne
                      </Badge>
                    ) : (
                      <Badge variant="outline">
                        <MapPin className="h-3 w-3" />
                        Présentiel
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{event.description}</p>
                  <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      {formatDateLabel(event.event_date)}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      {event.time_label}
                    </span>
                    <span className="flex items-center gap-2">
                      {event.is_online ? <Video className="h-4 w-4 text-primary" /> : <MapPin className="h-4 w-4 text-primary" />}
                      {event.location}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Users className="h-3.5 w-3.5" />
                      {event.attendees} / {event.max_attendees} inscrits
                    </span>
                    {tab === 'upcoming' ? (
                      <Button asChild size="sm">
                        <Link to="/contact">
                          S'inscrire
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">Terminé</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
