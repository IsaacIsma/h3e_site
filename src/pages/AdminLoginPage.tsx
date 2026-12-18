import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogIn, ShieldCheck, UserPlus } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function AdminLoginPage() {
  const { signIn, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'setup'>('login');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [isAdmin, loading, navigate]);

  const checkWhitelist = async (address: string): Promise<boolean> => {
    const { data, error: rpcError } = await supabase.rpc('is_whitelisted_admin', {
      email: address.trim(),
    });
    if (rpcError) return false;
    return data === true;
  };

  const handleEmailBlur = async () => {
    const address = email.trim();
    if (!address) return;
    const whitelisted = await checkWhitelist(address);
    setMode(whitelisted ? 'setup' : 'login');
  };

  const handleSetup = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setInfo(null);

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }

    const whitelisted = await checkWhitelist(email);
    if (!whitelisted) {
      setError("Cette adresse n'est pas autorisée à créer un compte administrateur.");
      return;
    }

    setBusy(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    if (signUpError) {
      if (signUpError.code === 'weak_password' || signUpError.message.includes('weak')) {
        setError(
          'Ce mot de passe est trop courant ou facile à deviner. Choisissez-en un plus solide : au moins 8 caractères avec des majuscules, des minuscules et des chiffres.'
        );
      } else if (signUpError.message === 'User already registered') {
        setError('Un compte existe déjà avec cette adresse. Utilisez le formulaire de connexion.');
      } else {
        setError("La création du compte a échoué. Vérifiez l'adresse e-mail et réessayez.");
      }
      setBusy(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError) {
      setInfo('Compte cree. Merci de vous connecter.');
      setMode('login');
      setBusy(false);
      return;
    }
    navigate('/admin', { replace: true });
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    const { error: err } = await signIn(email.trim(), password);
    if (err) {
      setError(
        err === 'Invalid login credentials'
          ? 'E-mail ou mot de passe incorrect.'
          : err
      );
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-muted/30 py-16">
      <div className="w-full max-w-md px-4">
        <Card>
          <CardContent className="pt-8">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-center font-display text-2xl font-bold text-foreground">
              Administration H3E
            </h1>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              {mode === 'setup'
                ? "Première configuration : définissez le mot de passe de votre compte administrateur."
                : 'Connectez-vous avec le compte administrateur pour gérer le contenu du site.'}
            </p>

            {mode === 'setup' ? (
              <form onSubmit={handleSetup} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="setup-email" className="mb-1.5 block text-sm font-medium text-foreground">
                    Adresse e-mail
                  </label>
                  <Input
                    id="setup-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={handleEmailBlur}
                  />
                </div>
                <div>
                  <label htmlFor="setup-password" className="mb-1.5 block text-sm font-medium text-foreground">
                    Nouveau mot de passe
                  </label>
                  <Input
                    id="setup-password"
                    type="password"
                    required
                    autoComplete="new-password"
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="confirm-password" className="mb-1.5 block text-sm font-medium text-foreground">
                    Confirmer le mot de passe
                  </label>
                  <Input
                    id="confirm-password"
                    type="password"
                    required
                    autoComplete="new-password"
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </p>
                )}
                {info && (
                  <p className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-primary">
                    {info}
                  </p>
                )}

                <Button type="submit" className="w-full" disabled={busy}>
                  <UserPlus className="h-4 w-4" />
                  {busy ? 'Configuration...' : 'Créer mon mot de passe'}
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className="w-full text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  J'ai déjà un mot de passe — se connecter
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                    Adresse e-mail
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="admin@educationh3e.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={handleEmailBlur}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
                    Mot de passe
                  </label>
                  <Input
                    id="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    placeholder="Votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </p>
                )}

                <Button type="submit" className="w-full" disabled={busy}>
                  <LogIn className="h-4 w-4" />
                  {busy ? 'Connexion...' : 'Se connecter'}
                </Button>
              </form>
            )}

            <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              Accès réservé aux administrateurs autorisés.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
