import { isQrIban, type SwissCurrency } from '@qrevermore/qr';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import type { PartyFields } from '@/lib/generator/state.ts';

import { Field, inputClass, TextField } from './Field.tsx';
import type { FormProps } from './types.ts';

type Values = FormProps<'swiss-qr-bill'>['values'];
/** What a text field needs besides its label. */
type FieldFor = (name: keyof Values) => {
  error: string | undefined;
  value: string;
  onValue: (value: string) => void;
  onBlur: () => void;
};

/** Name and structured address, with the lengths of the standard. */
function Party({ role, field }: { role: 'creditor' | 'debtor'; field: FieldFor }) {
  const t = useTranslations();
  const of = (part: 'Name' | 'Street' | 'Building' | 'PostalCode' | 'City' | 'Country') =>
    field(`${role}${part}` as keyof PartyFields<'creditor' | 'debtor'>);
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label={t('generator.swissBill.name')}
        autoComplete={role === 'creditor' ? 'name' : 'off'}
        maxLength={70}
        {...of('Name')}
      />
      <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-4">
        <TextField
          label={t('generator.vcard.street')}
          autoComplete="off"
          maxLength={70}
          {...of('Street')}
        />
        <TextField
          label={t('generator.swissBill.building')}
          autoComplete="off"
          maxLength={16}
          {...of('Building')}
        />
      </div>
      <div className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
        <TextField
          label={t('generator.vcard.postalCode')}
          autoComplete="off"
          maxLength={16}
          {...of('PostalCode')}
        />
        <TextField
          label={t('generator.vcard.city')}
          autoComplete="off"
          maxLength={35}
          {...of('City')}
        />
      </div>
      <TextField
        label={t('generator.vcard.country')}
        hint={t('generator.swissBill.countryHint')}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        maxLength={2}
        dir="ltr"
        {...of('Country')}
      />
    </div>
  );
}

const legendClass = 'mb-3 font-semibold';

/** A Swiss QR-bill: account, creditor, amount, reference and, if known, who pays. */
export default function SwissBillForm({
  values,
  onChange,
  onBlurField,
  errorFor,
}: FormProps<'swiss-qr-bill'>) {
  const t = useTranslations();
  const field: FieldFor = (name) => ({
    error: errorFor(name),
    value: values[name],
    onValue: (value) => onChange({ [name]: value }),
    onBlur: () => onBlurField(name),
  });
  const qr = isQrIban(values.iban);
  const [choice, setChoice] = useState<boolean | null>(null);
  // Open when a restored bill already names the payer.
  const debtorOpen = choice ?? Boolean(values.debtorName);

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-4">
        <legend className={legendClass}>{t('generator.swissBill.creditor')}</legend>
        <TextField
          label={t('generator.swissBill.iban')}
          hint={t('generator.swissBill.ibanHint')}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          dir="ltr"
          placeholder="CH52 0483 5012 3456 7100 0"
          {...field('iban')}
        />
        <Party role="creditor" field={field} />
      </fieldset>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4">
          <Field label={t('generator.swissBill.currency')} error={errorFor('currency')}>
            {({ id, describedBy, invalid }) => (
              <select
                id={id}
                value={values.currency}
                onChange={(event) => {
                  onChange({ currency: event.target.value as SwissCurrency });
                  onBlurField('currency');
                }}
                aria-describedby={describedBy}
                aria-invalid={invalid || undefined}
                className={inputClass}
              >
                <option>CHF</option>
                <option>EUR</option>
              </select>
            )}
          </Field>
          <TextField
            label={t('generator.swissBill.amount')}
            hint={t('generator.swissBill.amountHint')}
            inputMode="decimal"
            autoComplete="off"
            dir="ltr"
            placeholder="50.00"
            {...field('amount')}
          />
        </div>
        <TextField
          label={qr ? t('generator.swissBill.qrRef') : t('generator.swissBill.rfRef')}
          hint={qr ? t('generator.swissBill.qrRefHint') : t('generator.swissBill.rfRefHint')}
          autoComplete="off"
          spellCheck={false}
          dir="ltr"
          placeholder={qr ? '21 00000 00003 13947 14300 09017' : 'RF18 5390 0754 7034'}
          {...field('reference')}
        />
        <TextField
          label={t('generator.swissBill.message')}
          hint={t('generator.swissBill.messageHint')}
          maxLength={140}
          {...field('message')}
        />
      </div>
      <div className="rounded-(--radius-input) border border-zinc-200 px-3 py-1 dark:border-zinc-800">
        <button
          type="button"
          aria-expanded={debtorOpen}
          onClick={() => setChoice(!debtorOpen)}
          className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg text-start text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent"
        >
          {t('generator.swissBill.debtor')}
          <ChevronDown
            className={`size-4 shrink-0 transition-transform motion-reduce:transition-none ${debtorOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
        {debtorOpen && (
          <fieldset className="flex flex-col gap-4 pt-1 pb-3">
            <legend className="sr-only">{t('generator.swissBill.debtor')}</legend>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {t('generator.swissBill.debtorHint')}
            </p>
            <Party role="debtor" field={field} />
          </fieldset>
        )}
      </div>
    </div>
  );
}
