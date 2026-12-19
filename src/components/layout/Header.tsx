import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Youtube,
  Linkedin,
  Twitter,
  GraduationCap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS, SITE } from '@/lib/site';
import { Logo } from '@/components/ui/Logo';

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: SITE.social.facebook },
  { icon: Youtube, label: 'YouTube', href: SITE.social.youtube },
  { icon: Linkedin, label: 'LinkedIn', href: SITE.social.linkedin },
  { icon: Twitter, label: 'Twitter', href: SITE.social.twitter },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className={cn('sticky top-0 z-50 w-full transition-all duration-300', scrolled && 'shadow-lg')}>
      <div className="bg-accent text-white">
        <div className="container-h3e flex min-h-11 items-center justify-between gap-4 py-2 text-xs font-medium sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 transition-opacity hover:opacity-80">
              <Mail className="h-4 w-4" />
              <span>{SITE.email}</span>
            </a>
            <a href={`tel:${SITE.phone}`} className="hidden items-center gap-1.5 transition-opacity hover:opacity-80 sm:flex">
              <Phone className="h-4 w-4" />
              <span>{SITE.phone}</span>
            </a>
            <span className="hidden items-center gap-1.5 lg:flex">
              <MapPin className="h-4 w-4" />
              {SITE.address}
            </span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70 transition-colors hover:bg-white hover:text-accent"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-primary text-white">
        <div className="container-h3e flex min-h-[76px] items-center gap-4">
          <button
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-800 text-white transition-colors hover:bg-primary-700 xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <Logo variant="light" showText={false} className="shrink-0" />

          <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap px-2.5 py-3 text-[13px] font-semibold uppercase tracking-wide transition-colors',
                    isActive ? 'text-accent' : 'text-white hover:text-accent'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href="https://educationh3e.com/lms"
              target="_blank"
              rel="noopener noreferrer"
              title="Accéder à la plateforme"
              className="ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-fuchsia-500 px-3 py-2.5 text-[13px] font-bold uppercase tracking-wide text-slate-950 shadow-lg shadow-fuchsia-950/20 transition-all hover:-translate-y-0.5 hover:bg-fuchsia-400 hover:shadow-fuchsia-950/30"
            >
              <GraduationCap className="h-4 w-4" />
              LMS
            </a>
          </nav>

        </div>
      </div>

      <div className={cn('fixed inset-0 top-[120px] z-40 bg-primary xl:hidden', mobileOpen ? 'block animate-fade-in' : 'hidden')}>
        <nav className="container-h3e flex flex-col gap-1 py-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-3 text-base font-semibold uppercase transition-colors',
                  isActive ? 'bg-white text-primary' : 'text-white hover:bg-primary-700'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href="https://educationh3e.com/lms"
            target="_blank"
            rel="noopener noreferrer"
            title="Accéder à la plateforme"
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-fuchsia-500 px-4 py-3 text-base font-bold uppercase tracking-wide text-slate-950 shadow-lg shadow-fuchsia-950/20 transition-all hover:bg-fuchsia-400"
          >
            <GraduationCap className="h-5 w-5" />
            LMS
          </a>
        </nav>
      </div>
    </header>
  );
}
