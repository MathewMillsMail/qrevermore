import { Check, Nfc } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { type NfcFailure, nfcRecord, writeNfc } from '@/lib/generator/nfc.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';

type Status = 'idle' | 'waiting' | 'written' | NfcFailure;

const BUTTON =
  'inline-flex min-h-11 items-center gap-2 rounded-(--radius-input) px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-zinc-300 dark:hover:bg-zinc-800';

interface NfcWriteProps {
  result: GenerateResult;
  latest: () => { result: GenerateResult };
}

/** Writes the content of the code on an NFC tag held against the phone. Only where supported. */
export default function NfcWrite({ result, latest }: NfcWriteProps) {
  const t = useTranslations();
  const locale = useLocale();
  const [state, setState] = useState<{ for: string; status: Status } | null>(null);
  const pending = useRef<AbortController | null>(null);

  const recordOf = (code: GenerateResult) =>
    code.status === 'ready' ? nfcRecord(code.content.type, code.payload, locale) : null;
  const payload = result.status === 'ready' ? result.payload : null;

  // Another content, or leaving: a tag must not get what is no longer on screen.
  useEffect(() => () => pending.current?.abort(), [payload]);

  if (!recordOf(result)) return null;
  const status = state?.for === payload ? state.status : 'idle';

  async function write(overwrite: boolean) {
    const { result: code } = latest();
    const record = recordOf(code);
    if (!record || code.status !== 'ready') return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setState({ for: code.payload, status: 'waiting' });
    const outcome = await writeNfc(record, { overwrite, signal: controller.signal });
    // A newer attempt speaks for itself.
    if (pending.current !== controller) return;
    setState(outcome === 'cancelled' ? null : { for: code.payload, status: outcome ?? 'written' });
    if (outcome === null) track({ name: 'nfc_written', props: { type: code.content.type } });
  }

  return (
    <div className="flex flex-col items-center gap-1" data-testid="nfc">
      {status === 'waiting' ? (
        <button type="button" onClick={() => pending.current?.abort()} className={BUTTON}>
          {t('generator.nfc.cancel')}
        </button>
      ) : (
        <button type="button" onClick={() => void write(status === 'taken')} className={BUTTON}>
          {status === 'written' ? (
            <Check className="size-4 text-accent dark:text-accent-on-dark" aria-hidden="true" />
          ) : (
            <Nfc className="size-4" aria-hidden="true" />
          )}
          {status === 'taken'
            ? t('generator.nfc.replace')
            : status === 'written'
              ? t('generator.nfc.again')
              : t('generator.nfc.write')}
        </button>
      )}
      <p
        aria-live="polite"
        className="max-w-sm text-center text-xs text-zinc-600 dark:text-zinc-400"
      >
        {status === 'waiting' ? (
          <span className="font-medium">{t('generator.nfc.waiting')}</span>
        ) : status === 'written' ? (
          t('generator.nfc.written')
        ) : status !== 'idle' ? (
          <span className="font-medium text-red-700 dark:text-red-300">
            {t(`generator.nfc.errors.${status}`)}
          </span>
        ) : null}
      </p>
    </div>
  );
}
