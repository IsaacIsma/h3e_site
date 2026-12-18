import { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Video,
  FileText,
  Download,
  Filter,
  Star,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface Resource {
  id: number;
  title: string;
  type: 'Livre' | 'Video' | 'Article' | 'Support de cours';
  category: string;
  author: string;
  year: number;
  rating: number;
  downloads: number;
  description: string;
}

const resources: Resource[] = [
  { id: 1, title: 'Principes de management moderne', type: 'Livre', category: 'Management', author: 'P. Drucker', year: 2024, rating: 4.8, downloads: 3200, description: 'Un ouvrage de référence sur les théories du management contemporain.' },
  { id: 2, title: 'Introduction au machine learning', type: 'Video', category: 'Informatique', author: 'Dr. A. Singh', year: 2024, rating: 4.9, downloads: 5100, description: 'Série vidéo de 12 épisodes couvrant les bases du ML et du deep learning.' },
  { id: 3, title: 'Analyse financière pour débutants', type: 'Support de cours', category: 'Finance', author: 'Pr. M. Chen', year: 2023, rating: 4.6, downloads: 1800, description: "Support complet pour comprendre les états financiers et l'analyse fondamentale." },
  { id: 4, title: 'SEO: Guide Complet 2024', type: 'Article', category: 'Marketing', author: 'S. Laurent', year: 2024, rating: 4.7, downloads: 2400, description: 'Stratégies SEO avancées pour optimiser votre référencement naturel.' },
  { id: 5, title: 'Droit du Travail Essentiel', type: 'Livre', category: 'Droit', author: 'J. Nakamura', year: 2023, rating: 4.5, downloads: 920, description: 'Les fondamentaux du droit du travail expliqués clairement.' },
  { id: 6, title: 'React & TypeScript: Bonnes Pratiques', type: 'Video', category: 'Informatique', author: 'K. El Amrani', year: 2024, rating: 4.9, downloads: 6800, description: 'Tutoriels vidéo pour maîtriser React avec TypeScript en production.' },
  { id: 7, title: 'Psychologie du Leadership', type: 'Livre', category: 'Soft Skills', author: 'D. Goleman', year: 2023, rating: 4.8, downloads: 2900, description: "Comprendre l'intelligence émotionnelle et son rôle dans le leadership." },
  { id: 8, title: 'Cybersécurité : les bases', type: 'Support de cours', category: 'Informatique', author: 'A. Volkov', year: 2024, rating: 4.6, downloads: 3100, description: 'Support pédagogique couvrant les principes fondamentaux de la sécurité informatique.' },
  { id: 9, title: 'Marketing de Contenu', type: 'Article', category: 'Marketing', author: 'E. Garcia', year: 2024, rating: 4.5, downloads: 1500, description: 'Stratégies de content marketing pour construire votre marque.' },
  { id: 10, title: 'Comptabilité pour non-comptables', type: 'Video', category: 'Finance', author: 'R. Okafor', year: 2023, rating: 4.4, downloads: 2200, description: 'Vidéos accessibles pour comprendre la comptabilité sans prérequis.' },
  { id: 11, title: 'Gestion du temps et productivité', type: 'Livre', category: 'Soft Skills', author: 'M. Rossi', year: 2024, rating: 4.7, downloads: 4100, description: 'Méthodes prouvées pour optimiser votre temps et votre productivité.' },
  { id: 12, title: 'Initiation à la blockchain', type: 'Article', category: 'Informatique', author: 'T. Johnson', year: 2024, rating: 4.3, downloads: 1700, description: 'Introduction technique à la blockchain et à ses applications.' },
];

const typeIcons: Record<Resource['type'], typeof BookOpen> = {
  'Livre': BookOpen,
  'Video': Video,
  'Article': FileText,
  'Support de cours': FileText,
};

const typeColors: Record<Resource['type'], string> = {
  'Livre': 'default',
  'Video': 'accent',
  'Article': 'secondary',
  'Support de cours': 'success',
};

const categories = ['Tous', 'Management', 'Informatique', 'Marketing', 'Finance', 'Droit', 'Soft Skills'];
const types = ['Tous', 'Livre', 'Video', 'Article', 'Support de cours'];

export function BibliothequePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tous');
  const [type, setType] = useState('Tous');

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.author.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'Tous' || r.category === category;
      const matchesType = type === 'Tous' || r.type === type;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [search, category, type]);

  return (
    <div>
      <PageHeader
        title="Bibliothèque"
        subtitle="Une collection riche de ressources pédagogiques : livres, vidéos, articles et supports de cours accessibles à tous."
      />

      <section className="border-b border-border bg-background py-6">
        <div className="container-h3e">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher par titre ou auteur..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                    category === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-background text-muted-foreground hover:bg-muted'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Type:</span>
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  type === t
                    ? 'bg-accent text-accent-foreground'
                    : 'border border-border bg-background text-muted-foreground hover:bg-muted'
                )}
              >
                {t === 'Video' ? 'Vidéo' : t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-h3e">
          <p className="mb-6 text-sm text-muted-foreground">
            {filtered.length} ressource{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-20 text-center">
              <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="text-lg font-medium text-foreground">Aucune ressource trouvée</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((resource) => {
                const Icon = typeIcons[resource.type];
                return (
                  <Card key={resource.id} className="group flex flex-col hover:-translate-y-1 hover:shadow-lg">
                    <CardContent className="flex flex-1 flex-col pt-6">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <Badge variant={typeColors[resource.type] as 'default' | 'accent' | 'secondary' | 'success'}>
                          {resource.type === 'Video' ? 'Vidéo' : resource.type}
                        </Badge>
                      </div>
                      <h3 className="font-display text-base font-semibold leading-snug text-foreground">
                        {resource.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">{resource.description}</p>
                      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{resource.author}</span>
                        <span>-</span>
                        <span>{resource.year}</span>
                      </div>
                      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                          {resource.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="h-3.5 w-3.5" />
                          {resource.downloads.toLocaleString('fr-FR')}
                        </span>
                      </div>
                      <div className="mt-4 border-t border-border pt-4">
                        <Button size="sm" variant="outline" className="w-full">
                          <Download className="h-3.5 w-3.5" />
                          Télécharger
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
