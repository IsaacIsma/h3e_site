import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, children, className }: PageHeaderProps) {
  return (
    <section className={cn('relative overflow-hidden border-b border-border bg-muted/20', className)}>
      <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
      <div className="container-h3e relative py-14 md:py-20">
        <div className="max-w-3xl animate-fade-in-up">
          {children && <div className="mb-4">{children}</div>}
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
