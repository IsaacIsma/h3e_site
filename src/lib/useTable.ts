import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export function useTable<T>(table: string, orderBy: Record<string, boolean> = { position: true }) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    let query = supabase.from(table).select('*');
    for (const [column, ascending] of Object.entries(orderBy)) {
      query = query.order(column, { ascending });
    }

    query.then(({ data: rows, error: err }) => {
      if (!active) return;
      if (err) {
        setError('Impossible de charger les données.');
        setData([]);
      } else {
        setData((rows as T[]) ?? []);
        setError(null);
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  return { data, loading, error };
}

export function formatDateLabel(dateStr: string): string {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil.', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
  const [year, month, day] = dateStr.split('-');
  const idx = Number(month) - 1;
  return `${Number(day)} ${months[idx] ?? month} ${year}`;
}
