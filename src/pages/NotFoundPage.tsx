import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="font-display text-7xl font-extrabold text-primary md:text-9xl">404</div>
      <h1 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
        Page introuvable
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        La page que vous recherchez n'existe pas ou a été déplacée. Vérifiez l'URL
        ou revenez à la page d'accueil.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link to="/">
            <Home className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/contact">
            <ArrowLeft className="h-4 w-4" />
            Nous contacter
          </Link>
        </Button>
      </div>
    </div>
  );
}
