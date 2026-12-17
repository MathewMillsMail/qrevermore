import { isPngSize, MAX_PNG_SIZE, MIN_PNG_SIZE, PNG_SIZES } from '@qrevermore/qr';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Field, inputClass, TextField } from './forms/Field.tsx';

const CUSTOM = 'custom';
const isListed = (size: number) => (PNG_SIZES as readonly number[]).includes(size);

/** The width of PNG, JPEG and WebP files: a usual one, or any other typed in pixels. */
export function ImageSizeField({
  value,
  onChange,
}: {
  value: number;
  onChange: (size: number) => void;
}) {
  const t = useTranslations();
  const [custom, setCustom] = useState(false);
  // What is typed, kept while it is not a valid size; the last valid one stays in use.
  const [typed, setTyped] = useState<string | null>(null);
  const showCustom = custom || !isListed(value);
  const text = typed ?? String(value);
  const valid = isPngSize(Number(text)) && text.trim() !== '';

  return (
    <div className="flex flex-col gap-3">
      <Field label={t('generator.imageSize.label')}>
        {({ id }) => (
          <select
            id={id}
            value={showCustom ? CUSTOM : value}
            onChange={(event) => {
              setTyped(null);
              setCustom(event.target.value === CUSTOM);
              if (event.target.value !== CUSTOM) onChange(Number(event.target.value));
            }}
            className={inputClass}
          >
            {PNG_SIZES.map((size) => (
              <option key={size} value={size}>
                {t('generator.imageSize.value', { size })}
              </option>
            ))}
            <option value={CUSTOM}>{t('generator.imageSize.custom')}</option>
          </select>
        )}
      </Field>
      {showCustom && (
        <TextField
          label={t('generator.imageSize.width')}
          hint={valid ? t('generator.imageSize.range', RANGE) : undefined}
          error={valid ? undefined : t('generator.imageSize.range', RANGE)}
          value={text}
          onValue={(next) => {
            setTyped(next);
            setCustom(true);
            if (next.trim() !== '' && isPngSize(Number(next))) onChange(Number(next));
          }}
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
        />
      )}
    </div>
  );
}

const RANGE = { min: MIN_PNG_SIZE, max: MAX_PNG_SIZE };
