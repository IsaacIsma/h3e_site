import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
export interface FieldDef {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'checkbox' | 'select' | 'date' | 'list' | 'file';
  options?: string[];
  optionLabels?: Record<string, string>;
  accept?: string;
  help?: string;
  preview?: string | null;
  required?: boolean;
}

interface EntityFormProps {
  title: string;
  fields: FieldDef[];
  initial: Record<string, unknown>;
  submitting: boolean;
  error: string | null;
  onSubmit: (values: Record<string, unknown>) => void;
  onClose: () => void;
}

function toInputValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'boolean') return String(value);
  return String(value);
}

export function EntityForm({
  title,
  fields,
  initial,
  submitting,
  error,
  onSubmit,
  onClose,
}: EntityFormProps) {
  const [values, setValues] = useState<Record<string, string | boolean | File | null>>({});

  useEffect(() => {
    const next: Record<string, string | boolean | File | null> = {};
    for (const field of fields) {
      const v = initial[field.name];
      if (field.type === 'checkbox') next[field.name] = Boolean(v);
      else if (field.type === 'list') next[field.name] = Array.isArray(v) ? v.join('\n') : '';
      else if (field.type === 'file') next[field.name] = null;
      else next[field.name] = toInputValue(v);
    }
    setValues(next);
  }, [fields, initial]);

  const set = (name: string, value: string | boolean | File | null) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const payload: Record<string, unknown> = {};
    for (const field of fields) {
      const raw = values[field.name];
      if (field.type === 'number') payload[field.name] = Number(raw) || 0;
      else if (field.type === 'checkbox') payload[field.name] = Boolean(raw);
      else if (field.type === 'list')
        payload[field.name] = String(raw)
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean);
      else if (field.type === 'file') payload[field.name] = raw;
      else payload[field.name] = typeof raw === 'string' ? raw.trim() : raw;
    }
    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-foreground/50 p-4 py-10">
      <div className="w-full max-w-2xl rounded-2xl bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
          {fields.map((field) => (
            <div key={field.name}>
              {field.type === 'checkbox' ? (
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <input
                    type="checkbox"
                    checked={Boolean(values[field.name])}
                    onChange={(e) => set(field.name, e.target.checked)}
                    className="h-4 w-4 rounded border-border"
                  />
                  {field.label}
                </label>
              ) : field.type === 'list' ? (
                <>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  <textarea
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => set(field.name, e.target.value)}
                    rows={4}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    placeholder="Une ligne par élément"
                  />
                </>
              ) : field.type === 'file' ? (
                <>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  {field.preview && (
                    <img
                      src={field.preview}
                      alt="Photo actuelle"
                      className="mb-2 h-36 w-full rounded-lg border border-border object-cover"
                    />
                  )}
                  <input
                    type="file"
                    accept={field.accept}
                    required={field.required}
                    onChange={(e) => set(field.name, e.target.files?.[0] ?? null)}
                    className="block w-full cursor-pointer rounded-lg border border-input bg-background text-sm text-foreground file:mr-4 file:border-0 file:bg-primary file:px-4 file:py-2.5 file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
                  />
                  {field.help && <p className="mt-1.5 text-xs text-muted-foreground">{field.help}</p>}
                  {values[field.name] instanceof File && (
                    <p className="mt-1.5 text-xs font-medium text-primary">
                      {(values[field.name] as File).name}
                    </p>
                  )}
                </>
              ) : field.type === 'textarea' ? (
                <>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  <textarea
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => set(field.name, e.target.value)}
                    rows={3}
                    required={field.required}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </>
              ) : field.type === 'select' ? (
                <>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  <select
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => set(field.name, e.target.value)}
                    required={field.required}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  >
                    {(field.options ?? []).map((opt) => (
                      <option key={opt} value={opt}>
                        {field.optionLabels?.[opt] ?? opt}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  <Input
                    type={field.type}
                    value={String(values[field.name] ?? '')}
                    onChange={(e) => set(field.name, e.target.value)}
                    required={field.required}
                  />
                </>
              )}
            </div>
          ))}

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
