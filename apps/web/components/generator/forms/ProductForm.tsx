import { ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

/** How to get a GTIN, with the GS1 organization of each country. */
const GET_GTIN = 'https://www.gs1.org/standards/get-barcodes';

/** A product as a GS1 Digital Link: its GTIN, then what sets this batch or item apart. */
export default function ProductForm({
  values,
  onChange,
  onBlurField,
  errorFor,
}: FormProps<'gs1-digital-link'>) {
  const t = useTranslations();
  const field = (name: keyof typeof values) => ({
    error: errorFor(name),
    value: values[name],
    onValue: (value: string) => onChange({ [name]: value }),
    onBlur: () => onBlurField(name),
  });
  const code = {
    autoComplete: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    dir: 'ltr',
  } as const;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <TextField
          label={t('generator.gs1.gtin')}
          hint={t('generator.gs1.gtinHint')}
          inputMode="numeric"
          placeholder="9520123456788"
          {...code}
          {...field('gtin')}
        />
        <a
          href={GET_GTIN}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-accent"
        >
          {t('generator.gs1.getGtin')}
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t('generator.gs1.lot')}
          maxLength={20}
          placeholder="ABC123"
          {...code}
          {...field('lot')}
        />
        <TextField
          label={t('generator.gs1.serial')}
          maxLength={20}
          placeholder="12345"
          {...code}
          {...field('serial')}
        />
      </div>
      <TextField label={t('generator.gs1.expiry')} type="date" {...field('expiry')} />
      <TextField
        label={t('generator.gs1.domain')}
        hint={t('generator.gs1.domainHint')}
        inputMode="url"
        placeholder="id.gs1.org"
        {...code}
        {...field('domain')}
      />
    </div>
  );
}
