import { useTranslations } from 'next-intl';

import { addUtm, hasUtm } from '@/lib/generator/utm.ts';

import { TextField } from './Field.tsx';
import type { FormProps } from './types.ts';
import { UtmSection } from './UtmSection.tsx';

export function UrlForm({ values, onChange, onBlurField, errorFor }: FormProps<'url'>) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-3">
      <TextField
        label={t('generator.url.label')}
        hint={t('generator.url.hint')}
        error={errorFor('url')}
        value={values.url}
        onValue={(url) => onChange({ url })}
        onBlur={() => onBlurField('url')}
        type="text"
        inputMode="url"
        autoComplete="url"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        dir="ltr"
        placeholder={t('generator.url.placeholder')}
      />
      <UtmSection
        values={values}
        onChange={onChange}
        link={values.url.trim() && hasUtm(values) ? addUtm(values.url, values) : null}
      />
    </div>
  );
}
