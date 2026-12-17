import type { QrContentType } from '@qrevermore/qr';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';

import { FEATURED_TYPES, MORE_GROUPS } from '@/lib/generator/typeGroups.ts';

import { TYPE_ICONS } from './typeIcons.ts';

interface TypePickerProps {
  value: QrContentType;
  onChange: (type: QrContentType) => void;
}

const gridClass = 'grid grid-cols-3 gap-2 sm:flex sm:flex-wrap';
const tileClass =
  'flex h-full min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-(--radius-input) border px-1 py-2 text-center text-xs font-medium transition-colors sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm';

/**
 * Content types: the most used ones, then the others in groups behind "More types". All are the
 * same native radio group, so arrow keys move between the visible types and screen readers
 * announce the selection. A type chosen in the groups stays visible once they are closed.
 */
export function TypePicker({ value, onChange }: TypePickerProps) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const ref = useRef<HTMLFieldSetElement>(null);
  const refocus = useRef(false);

  // Closing the groups moves the chosen type to the main grid: the focus follows it.
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    ref.current?.querySelector<HTMLInputElement>('input:checked')?.focus();
  }, [open]);

  const option = (type: QrContentType, grouped = false) => {
    const Icon = TYPE_ICONS[type];
    return (
      <label key={type} className="relative">
        <input
          type="radio"
          name="qr-type"
          value={type}
          checked={value === type}
          onChange={() => onChange(type)}
          onClick={(event) => {
            // A tap in the groups is the final choice; the arrow keys keep browsing them.
            if (!grouped || event.detail === 0) return;
            refocus.current = true;
            setOpen(false);
          }}
          className="peer absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
        />
        <span
          className={`${tileClass} border-zinc-300 bg-white peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:bg-zinc-100 peer-checked:hover:bg-accent-hover dark:border-zinc-700 dark:bg-zinc-900 dark:peer-checked:border-accent dark:peer-checked:bg-accent dark:hover:bg-zinc-800`}
        >
          <Icon className="size-5 shrink-0 sm:size-4" aria-hidden="true" />
          {t(`generator.types.${type}`)}
        </span>
      </label>
    );
  };

  return (
    <fieldset ref={ref} className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{t('generator.typesLabel')}</legend>
      <div className={gridClass}>
        {FEATURED_TYPES.map((type) => option(type))}
        {!open && !FEATURED_TYPES.includes(value) && option(value)}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={moreId}
          onClick={() => setOpen(!open)}
          className={`${tileClass} border-dashed border-zinc-400 text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800`}
        >
          <ChevronDown
            className={`size-5 shrink-0 transition-transform motion-reduce:transition-none sm:order-last sm:size-4 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
          {t('generator.moreTypes')}
        </button>
      </div>
      <div
        id={moreId}
        hidden={!open}
        className="mt-3 grid gap-4 rounded-(--radius-card) border border-zinc-200 p-4 sm:grid-cols-2 dark:border-zinc-800"
      >
        {open &&
          MORE_GROUPS.map(({ id, types }) => (
            <div key={id} role="group" aria-labelledby={`${moreId}-${id}`}>
              <p
                id={`${moreId}-${id}`}
                className="mb-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400"
              >
                {t(`generator.typeGroups.${id}`)}
              </p>
              <div className={gridClass}>{types.map((type) => option(type, true))}</div>
            </div>
          ))}
      </div>
    </fieldset>
  );
}
