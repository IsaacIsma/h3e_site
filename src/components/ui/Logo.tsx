import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  showText?: boolean;
}

export function Logo({ className, variant = 'dark', showText = true }: LogoProps) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)}>
      <img
        src="/WhatsApp_Image_2025-08-05_at_10.56.00.jpeg"
        alt="H3E Education Hub"
        className={cn(
          'h-14 w-14 rounded-sm object-contain shadow-sm',
          variant === 'light' ? 'bg-white' : 'bg-white'
        )}
      />
      {showText && (
        <span
          className={cn(
            'font-display text-lg font-bold tracking-tight',
            variant === 'light' ? 'text-white' : 'text-foreground'
          )}
        >
          H3E
        </span>
      )}
    </Link>
  );
}
