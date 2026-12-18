import { normalizePixKey, PIX_KEY_TYPES, pixDescriptionMax, type PixKeyType } from '@qrevermore/qr';
import { useTranslations } from 'next-intl';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

/** How each kind of key looks, and the keyboard that types it best. */
const KEY_INPUT: Record<PixKeyType, { placeholder: string; inputMode: 'tel' | 'email' | 'text' }> =
  {
    phone: { placeholder: '(61) 91234-5678', inputMode: 'tel' },
    email: { placeholder: 'nome@example.com', inputMode: 'email' },
    // Not "numeric": a CNPJ can hold letters.
    document: { placeholder: '123.456.789-09', inputMode: 'text' },
    random: { placeholder: '123e4567-e12b-12d1-a456-426655440000', inputMode: 'text' },
  };

/** A static Pix code: the key, who receives and, if known, how much and what for. */
export function PixForm({ values, onChange, onBlurField, errorFor }: FormProps<'pix'>) {
  const t = useTranslations();
  const field = (name: keyof typeof values) => ({
    error: errorFor(name),
    value: values[name],
    onValue: (value: string) => onChange({ [name]: value }),
    onBlur: () => onBlurField(name),
  });
  // The description shares its space with the key.
  const room = pixDescriptionMax(normalizePixKey(values.keyType, values.key) ?? '');
  return (
    <div className="flex flex-col gap-4">
      <Field label={t('generator.pix.keyType')}>
        {({ id }) => (
          <select
            id={id}
            value={values.keyType}
            onChange={(event) => onChange({ keyType: event.target.value as PixKeyType })}
            className={inputClass}
          >
            {PIX_KEY_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`generator.pix.keyTypes.${type}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <TextField
        label={t('generator.pix.key')}
        hint={t('generator.pix.keyHint')}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        dir="ltr"
        {...KEY_INPUT[values.keyType]}
        {...field('key')}
      />
      <TextField
        label={t('generator.pix.name')}
        hint={t('generator.pix.nameHint')}
        autoComplete="name"
        maxLength={25}
        {...field('name')}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t('generator.pix.city')}
          autoComplete="address-level2"
          maxLength={15}
          {...field('city')}
        />
        <TextField
          label={t('generator.pix.amount')}
          hint={t('generator.pix.amountHint')}
          inputMode="decimal"
          autoComplete="off"
          dir="ltr"
          placeholder="25,00"
          {...field('amount')}
        />
      </div>
      <TextField
        label={t('generator.pix.description')}
        hint={t('generator.pix.descriptionHint', { count: room })}
        maxLength={room}
        {...field('description')}
      />
      <TextField
        label={t('generator.pix.txid')}
        hint={t('generator.pix.txidHint')}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={25}
        dir="ltr"
        {...field('txid')}
      />
    </div>
  );
}

/** A static UPI code: the UPI ID, the payee and, if known, how much and what for. */
export function UpiForm({ values, onChange, onBlurField, errorFor }: FormProps<'upi'>) {
  const t = useTranslations();
  const field = (name: keyof typeof values) => ({
    error: errorFor(name),
    value: values[name],
    onValue: (value: string) => onChange({ [name]: value }),
    onBlur: () => onBlurField(name),
  });
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.upi.id')}
        hint={t('generator.upi.idHint')}
        inputMode="email"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        dir="ltr"
        placeholder="name@bank"
        {...field('id')}
      />
      <TextField
        label={t('generator.upi.name')}
        autoComplete="name"
        maxLength={99}
        {...field('name')}
      />
      <TextField
        label={t('generator.upi.amount')}
        hint={t('generator.upi.amountHint')}
        inputMode="decimal"
        autoComplete="off"
        dir="ltr"
        placeholder="250"
        {...field('amount')}
      />
      <TextField label={t('generator.upi.note')} maxLength={50} {...field('note')} />
    </div>
  );
}
