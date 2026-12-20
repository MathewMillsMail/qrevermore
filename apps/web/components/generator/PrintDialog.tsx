import { Download, Printer, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ComponentType, type ReactNode, useId, useRef, useState } from 'react';

interface PrintDialogProps {
  /** The button that opens the dialog, and the dialog's title. */
  open: string;
  title: string;
  /** The button's icon: a printer by default. */
  icon?: ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>;
  /** False while there is no code to print. */
  ready: boolean;
  /** The page as an SVG document, and its text alternative. */
  preview: string | null;
  previewLabel: string;
  /** Shown in place of the preview when there is none. */
  empty?: string;
  /** Makes the PDF and saves it. Left out when the options bring their own downloads. */
  onDownload?: () => Promise<void>;
  /** The options of the page. */
  children: ReactNode;
}

/** A button and its dialog: the options of a printed page, its preview and the PDF download. */
export function PrintDialog({
  open,
  title,
  icon: Icon = Printer,
  ready,
  preview,
  previewLabel,
  empty,
  onDownload,
  children,
}: PrintDialogProps) {
  const t = useTranslations();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [status, setStatus] = useState<'idle' | 'busy' | 'error'>('idle');

  async function download() {
    setStatus('busy');
    try {
      await onDownload?.();
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={!ready}
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-input) px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        <Icon className="size-4" aria-hidden="true" />
        {open}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto max-h-[92dvh] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto rounded-(--radius-card) bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-zinc-950/60 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t('generator.print.close')}
            className="ms-auto inline-flex size-11 items-center justify-center rounded-full hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:hover:bg-zinc-800"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-6 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            {children}
            {onDownload && (
              <>
                <button
                  type="button"
                  onClick={() => void download()}
                  disabled={!preview || status === 'busy'}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-(--radius-input) bg-accent px-4 font-semibold text-white shadow-sm hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download className="size-5" aria-hidden="true" />
                  {t('generator.print.download')}
                </button>
                <p
                  aria-live="polite"
                  className="text-center text-xs text-zinc-600 dark:text-zinc-400"
                >
                  {status === 'error' ? (
                    <span className="font-medium text-red-700 dark:text-red-300">
                      {t('generator.print.error')}
                    </span>
                  ) : (
                    t('generator.print.local')
                  )}
                </p>
              </>
            )}
          </div>
          <div className="flex min-w-0 items-start justify-center rounded-(--radius-input) bg-zinc-100 p-4 dark:bg-zinc-800">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element -- a generated data URL
              <img
                src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(preview)}`}
                alt={previewLabel}
                data-testid="kit-preview"
                className="max-h-[70dvh] w-auto max-w-full bg-white shadow-md"
              />
            ) : (
              empty && <p className="py-16 text-sm text-zinc-600 dark:text-zinc-400">{empty}</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
