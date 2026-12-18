import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { SITE } from '@/lib/site';
import { Logo } from '@/components/ui/Logo';

const quickLinks = [
  { label: 'Accueil', path: '/' },
  { label: 'Formations', path: '/formations' },
  { label: 'Evenements', path: '/evenements' },
  { label: 'Marketplace', path: '/marketplace' },
];

const supportLinks = [
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
  { label: 'Devenir Donateur', path: '/donateur' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-primary-900 text-white">
      <div className="container-h3e py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Logo variant="light" showText={false} />
            <div className="mt-6 flex items-center gap-4">
              {[
                { Icon: Facebook, href: SITE.social.facebook, label: 'Facebook' },
                { Icon: Twitter, href: SITE.social.twitter, label: 'Twitter' },
                { Icon: Instagram, href: SITE.social.instagram, label: 'Instagram' },
                { Icon: Youtube, href: SITE.social.youtube, label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/90 transition-colors hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-display text-xl font-bold text-white">Liens Rapides</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-base text-white/80 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-display text-xl font-bold text-white">Support</h4>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-base text-white/80 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/admin" className="text-base text-white/80 transition-colors hover:text-accent">
                  Admin
                </Link>
              </li>
              <li>
                <span className="text-base text-white/80">Conditions d'utilisation</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-display text-xl font-bold text-white">Contact</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-base text-white/80">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-white" />
                <span>
                  01 BP 2113 Ouaga CNT,
                  <br />
                  Ouagadougou, Burkina Faso
                </span>
              </li>
              <li className="flex items-center gap-3 text-base text-white/80">
                <Phone className="h-5 w-5 shrink-0 text-white" />
                <a href={`tel:${SITE.phone}`} className="transition-colors hover:text-accent">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-base text-white/80">
                <Mail className="h-5 w-5 shrink-0 text-white" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-accent">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-center">
          <p className="text-sm text-white/65">
            © {new Date().getFullYear()} H3E. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
