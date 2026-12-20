'use client';

import { type QrContentType, renderSvg } from '@qrevermore/qr';
import { ChevronDown, Palette } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { track } from '@/lib/analytics.ts';
import {
  designFor,
  errorCorrectionOf,
  hasFixedDesign,
  svgOptionsOf,
} from '@/lib/generator/design.ts';
import { ERROR_FIELD, generate, type GenerateResult } from '@/lib/generator/result.ts';
import {
  contentOf,
  type FormValues,
  generatorReducer,
  INITIAL_STATE,
  isBlank,
} from '@/lib/generator/state.ts';
import { captionOf, subject } from '@/lib/generator/subject.ts';
import { usePayloadBuilder } from '@/lib/generator/usePayloadBuilder.ts';
import { useScanCheck } from '@/lib/generator/useScanCheck.ts';
import { useDebounced } from '@/lib/useDebounced.ts';

import { DownloadBar } from './DownloadBar.tsx';
import { UrlForm } from './forms/UrlForm.tsx';
import { QrPreview } from './QrPreview.tsx';
import { ScanBadge } from './ScanBadge.tsx';
import { TypePicker } from './TypePicker.tsx';

/** Placeholder while a form loads, as tall as the form (measured), so the page doesn't jump. */
const placeholder = (height: string) => {
  const Loading = () => <div className={height} aria-hidden="true" />;
  return Loading;
};

// The link form is on every landing page; the others load when their type is picked.
const TextForm = dynamic(() => import('./forms/TextForm.tsx').then((m) => m.TextForm), {
  loading: placeholder('h-[168px]'),
});
const WifiForm = dynamic(() => import('./forms/WifiForm.tsx').then((m) => m.WifiForm), {
  loading: placeholder('h-[342px]'),
});
const VCardForm = dynamic(() => import('./forms/VCardForm.tsx').then((m) => m.VCardForm), {
  loading: placeholder('h-[1208px] sm:h-[768px]'),
});
const EmailForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.EmailForm), {
  loading: placeholder('h-[296px]'),
});
const SmsForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.SmsForm), {
  loading: placeholder('h-[208px]'),
});
const PhoneForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.PhoneForm), {
  loading: placeholder('h-[72px]'),
});
const WhatsAppForm = dynamic(() => import('./forms/MessageForms.tsx').then((m) => m.WhatsAppForm), {
  loading: placeholder('h-[234px]'),
});
const LocationForm = dynamic(() => import('./forms/PlaceForms.tsx').then((m) => m.LocationForm), {
  loading: placeholder('h-[204px] sm:h-[184px]'),
});
const SocialForm = dynamic(() => import('./forms/BusinessForms.tsx').then((m) => m.SocialForm), {
  loading: placeholder('h-[184px]'),
});
const ReviewForm = dynamic(() => import('./forms/BusinessForms.tsx').then((m) => m.ReviewForm), {
  loading: placeholder('h-[160px]'),
});
const SepaForm = dynamic(() => import('./forms/BusinessForms.tsx').then((m) => m.SepaForm), {
  loading: placeholder('h-[476px]'),
});
const SwissBillForm = dynamic(() => import('./forms/SwissBillForm.tsx'), {
  loading: placeholder('h-[1060px] sm:h-[860px]'),
});
const PixForm = dynamic(() => import('./forms/PaymentForms.tsx').then((m) => m.PixForm), {
  loading: placeholder('h-[740px] sm:h-[644px]'),
});
const UpiForm = dynamic(() => import('./forms/PaymentForms.tsx').then((m) => m.UpiForm), {
  loading: placeholder('h-[392px]'),
});
const ProductForm = dynamic(() => import('./forms/ProductForm.tsx'), {
  loading: placeholder('h-[560px] sm:h-[440px]'),
});
const EventForm = dynamic(() => import('./forms/PlaceForms.tsx').then((m) => m.EventForm), {
  loading: placeholder('h-[558px] sm:h-[470px]'),
});

/** Copy, share and link buttons: shown only once the browser's support is known. */
const ShareActions = dynamic(() => import('./ShareActions.tsx').then((m) => m.ShareActions), {
  ssr: false,
});

/** Printable kits: their layouts and PDF writer load with the button, after the page. */
const PrintKit = dynamic(() => import('./PrintKit.tsx'), { ssr: false });

/** A picture behind the code, in its own dialog. */
const ArtMode = dynamic(() => import('./ArtMode.tsx'), { ssr: false });

/** The payment part and receipt of a Swiss QR-bill, in place of the kits. */
const PaymentPart = dynamic(() => import('./PaymentPart.tsx'), { ssr: false });

/** Shorter-link tip and simulated field test, loaded after the page. */
const CodeHealth = dynamic(() => import('./CodeHealth.tsx'), { ssr: false });

/** The device's recent codes, read from IndexedDB after the page has loaded. */
const RecentCodes = dynamic(() => import('./RecentCodes.tsx'), { ssr: false });

/** As tall as the panel's first tab (measured), so the page doesn't jump when it loads. */
const CustomizePlaceholder = () => <div className="h-40 lg:h-[578px]" aria-hidden="true" />;

/** Loaded on first opening: the design options stay out of the landing page's JavaScript. */
const CustomizePanel = dynamic(() => import('./customize/CustomizePanel.tsx'), {
  ssr: false,
  loading: () => <CustomizePlaceholder />,
});

const noSubscribe = () => () => {};

/** Tailwind's `lg`: the two-column layout. */
const WIDE = '(min-width: 64rem)';
const onWideChange = (onChange: () => void) => {
  const query = matchMedia(WIDE);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

/** What the example code opens. */
const EXAMPLE = { type: 'url', url: 'https://qrevermore.com' } as const;
type ReadyResult = Extract<GenerateResult, { status: 'ready' }>;

/** The preview follows the typing after this pause, so it doesn't flicker on every key. */
const PREVIEW_DELAY_MS = 150;

/**
 * The QR generator: pick a type, fill the form, the code updates live, download it. Everything
 * happens on the device; analytics only ever see the type and the format.
 */
export function Generator({ initialType = 'url' }: { initialType?: QrContentType }) {
  const t = useTranslations();
  const [state, dispatch] = useReducer(generatorReducer, initialType, (type) => ({
    ...INITIAL_STATE,
    type,
  }));
  const [visited, setVisited] = useState<ReadonlySet<string>>(new Set());

  const describe = (r: GenerateResult) =>
    r.status === 'ready'
      ? t(`generator.preview.label.${r.content.type}`, { value: subject(r.content, r.payload) })
      : t('generator.preview.blank');

  const build = usePayloadBuilder(state.type);
  const debounced = useDebounced(state, PREVIEW_DELAY_MS);
  const design = useMemo(
    () => designFor(debounced.type, debounced.design),
    [debounced.type, debounced.design],
  );
  const result: GenerateResult = useMemo(
    () => generate(build, contentOf(debounced), isBlank(debounced), errorCorrectionOf(design)),
    [build, debounced, design],
  );
  // Shown until something is typed, so the design options can be tried at once.
  const example = useMemo(
    () => generate(build, EXAMPLE, false, errorCorrectionOf(design)) as ReadyResult,
    [build, design],
  );
  const svgOptions = useMemo(
    () =>
      result.status === 'blank'
        ? // The example is a link: it doesn't carry the emblem of a payment code.
          { ...svgOptionsOf(design, captionOf(example)), emblem: null }
        : svgOptionsOf(design, captionOf(result)),
    [design, result, example],
  );
  const scan = useScanCheck(result, design);
  // The design options are open on large screens and closed on small ones, until the visitor
  // decides. The CSS alone gives the first state, so nothing moves when the page gets interactive.
  const wide = useSyncExternalStore(
    onWideChange,
    () => matchMedia(WIDE).matches,
    () => false,
  );
  const [customizeChoice, setCustomizeChoice] = useState<boolean | null>(null);
  const customizeOpen = customizeChoice ?? wide;
  const label = describe(result);
  // Recreated on every render, so a click always sees what is typed right now.
  const latest = () => {
    const now = designFor(state.type, state.design);
    const fresh = generate(build, contentOf(state), isBlank(state), errorCorrectionOf(now));
    return { result: fresh, label: describe(fresh), design: now };
  };

  // The result runs a moment behind the form: an error that is already fixed must not show, as it
  // would also move what is below just as it is tapped.
  const settled = debounced === state;
  const errorFor = useCallback(
    (field: string) =>
      settled &&
      result.status === 'error' &&
      (result.field ?? ERROR_FIELD[result.code]) === field &&
      visited.has(field)
        ? t(`generator.errors.${result.code}`)
        : undefined,
    [settled, result, visited, t],
  );
  const onBlurField = useCallback(
    (field: string) =>
      setVisited((fields) => (fields.has(field) ? fields : new Set(fields).add(field))),
    [],
  );

  function selectType(type: QrContentType) {
    dispatch({ kind: 'type', type });
    track({ name: 'qr_type_selected', props: { type } });
  }

  function update<T extends QrContentType>(type: T) {
    return (patch: Partial<FormValues<T>>) =>
      dispatch({ kind: 'update', type, patch } as Parameters<typeof dispatch>[0]);
  }

  const formProps = { onBlurField, errorFor };
  // False in the static HTML, true once React runs: tests and styles can wait for it.
  const interactive = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

  // Fragments the generator reads, then removes from the address: a design link (#d=…), and a
  // template of the home gallery (#template=…), which also brings the generator into view.
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const read = async () => {
      const { hash, pathname, search } = window.location;
      if (hash.startsWith('#d=')) {
        const { decodeDesign } = await import('@/lib/generator/link.ts');
        const shared = decodeDesign(hash);
        if (shared) dispatch({ kind: 'restore', state: shared });
      } else if (hash.startsWith('#template=')) {
        const { templateFromHash, templatePatch } = await import('@/lib/generator/templates.ts');
        const template = templateFromHash(hash);
        if (template) {
          const cta = t(`generator.customize.frame.cta.${template.cta}`);
          dispatch({ kind: 'design', patch: templatePatch(template, cta) });
          track({ name: 'template_used', props: { template: template.id, place: 'gallery' } });
          sectionRef.current?.focus({ preventScroll: true });
          sectionRef.current?.scrollIntoView();
        }
      } else return;
      window.history.replaceState(null, '', pathname + search);
    };
    void read();
    const onHashChange = () => void read();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [t]);

  const [historyVersion, setHistoryVersion] = useState(0);
  const latestWithSave = () => {
    const current = latest();
    return {
      ...current,
      saved: () => {
        const ready = current.result;
        if (ready.status !== 'ready') return;
        const options = { ...svgOptionsOf(current.design, captionOf(ready)), size: 96 };
        const thumbnail = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(ready.matrix, options))}`;
        void import('@/lib/generator/history.ts')
          .then(({ addRecent }) =>
            addRecent({
              type: ready.content.type,
              label: current.label,
              payload: ready.payload,
              thumbnail,
              state,
            }),
          )
          .then(() => setHistoryVersion((version) => version + 1));
      },
    };
  };
  const link = async () => {
    const { encodeDesign } = await import('@/lib/generator/link.ts');
    return `${window.location.origin}${window.location.pathname}${encodeDesign(state)}`;
  };

  // Its place is kept while it loads, so the download button never moves under a click.
  const health = result.status === 'ready' && (
    <div className="min-h-11">
      <CodeHealth
        result={result}
        design={design}
        url={state.type === 'url' ? state.url.url : null}
        onUrl={(url) => dispatch({ kind: 'update', type: 'url', patch: { url } })}
      />
    </div>
  );

  const print =
    state.type === 'swiss-qr-bill' ? (
      <PaymentPart result={result} />
    ) : (
      <div className="flex flex-wrap justify-center">
        <PrintKit result={result} state={debounced} />
        <ArtMode result={result} size={design.pngSize} />
      </div>
    );

  return (
    <>
      <section
        ref={sectionRef}
        tabIndex={-1}
        data-generator
        data-interactive={interactive || undefined}
        aria-label={t('generator.label')}
        className="grid w-full scroll-mt-4 grid-cols-[minmax(0,1fr)] gap-6 outline-none lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10 lg:pb-0"
      >
        <div className="flex min-w-0 flex-col gap-6">
          <TypePicker value={state.type} onChange={selectType} />
          {state.type === 'url' && (
            <UrlForm values={state.url} onChange={update('url')} {...formProps} />
          )}
          {state.type === 'text' && (
            <TextForm values={state.text} onChange={update('text')} {...formProps} />
          )}
          {state.type === 'wifi' && (
            <WifiForm values={state.wifi} onChange={update('wifi')} {...formProps} />
          )}
          {state.type === 'vcard' && (
            <VCardForm values={state.vcard} onChange={update('vcard')} {...formProps} />
          )}
          {state.type === 'email' && (
            <EmailForm values={state.email} onChange={update('email')} {...formProps} />
          )}
          {state.type === 'sms' && (
            <SmsForm values={state.sms} onChange={update('sms')} {...formProps} />
          )}
          {state.type === 'phone' && (
            <PhoneForm values={state.phone} onChange={update('phone')} {...formProps} />
          )}
          {state.type === 'whatsapp' && (
            <WhatsAppForm values={state.whatsapp} onChange={update('whatsapp')} {...formProps} />
          )}
          {state.type === 'location' && (
            <LocationForm values={state.location} onChange={update('location')} {...formProps} />
          )}
          {state.type === 'event' && (
            <EventForm values={state.event} onChange={update('event')} {...formProps} />
          )}
          {state.type === 'social' && (
            <SocialForm values={state.social} onChange={update('social')} {...formProps} />
          )}
          {state.type === 'review' && (
            <ReviewForm values={state.review} onChange={update('review')} {...formProps} />
          )}
          {state.type === 'sepa' && (
            <SepaForm values={state.sepa} onChange={update('sepa')} {...formProps} />
          )}
          {state.type === 'swiss-qr-bill' && (
            <SwissBillForm
              values={state['swiss-qr-bill']}
              onChange={update('swiss-qr-bill')}
              {...formProps}
            />
          )}
          {state.type === 'pix' && (
            <PixForm values={state.pix} onChange={update('pix')} {...formProps} />
          )}
          {state.type === 'upi' && (
            <UpiForm values={state.upi} onChange={update('upi')} {...formProps} />
          )}
          {state.type === 'gs1-digital-link' && (
            <ProductForm
              values={state['gs1-digital-link']}
              onChange={update('gs1-digital-link')}
              {...formProps}
            />
          )}
          {hasFixedDesign(state.type) ? (
            <p
              data-testid="fixed-design"
              className="flex gap-3 rounded-(--radius-card) border border-zinc-200 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            >
              <Palette className="size-5 shrink-0" aria-hidden="true" />
              {t('generator.customize.fixed')}
            </p>
          ) : (
            <section className="rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800">
              <h2>
                <button
                  type="button"
                  aria-expanded={customizeOpen}
                  aria-controls="customize"
                  onClick={() => setCustomizeChoice(!customizeOpen)}
                  className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-(--radius-input) text-start font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Palette
                    className="size-5 text-accent dark:text-accent-on-dark"
                    aria-hidden="true"
                  />
                  {t('generator.customize.title')}
                  <ChevronDown
                    className={`ms-auto size-5 transition-transform motion-reduce:transition-none ${customizeOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </h2>
              <div
                id="customize"
                className={`pt-3 ${customizeChoice === null ? 'hidden lg:block' : customizeChoice ? '' : 'hidden'}`}
              >
                {!customizeOpen && <CustomizePlaceholder />}
                {customizeOpen && (
                  <CustomizePanel
                    design={state.design}
                    type={state.type}
                    onChange={(patch) => dispatch({ kind: 'design', patch })}
                    onPreset={(id) => dispatch({ kind: 'preset', id })}
                    autoCaption={captionOf(result)}
                  />
                )}
              </div>
            </section>
          )}
        </div>
        <div className="sticky top-0 z-10 order-first -mx-4 border-b border-zinc-200 bg-white px-4 py-3 lg:top-6 lg:order-none lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 dark:border-zinc-800 dark:bg-zinc-950 lg:dark:bg-transparent">
          <QrPreview result={result} label={label} options={svgOptions} sample={example.matrix} />
          <div className="mt-3">
            <ScanBadge scan={scan} onFix={(patch) => dispatch({ kind: 'design', patch })} />
          </div>
          <div className="mt-5 hidden flex-col gap-3 lg:flex">
            {health}
            <DownloadBar result={result} latest={latestWithSave} transparent={design.transparent} />
            <ShareActions result={result} latest={latest} link={link} />
            <div className="flex justify-center">{print}</div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 lg:hidden">
          <ShareActions result={result} latest={latest} link={link} />
          {print}
          <div className="w-full">{health}</div>
        </div>
        {/* Mobile: the download bar sticks to the bottom while the generator is on screen, and
          stops at its end so it never covers the content below. */}
        <div className="sticky bottom-0 z-20 -mx-4 border-t border-zinc-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
          <DownloadBar result={result} latest={latestWithSave} transparent={design.transparent} />
        </div>
      </section>
      <RecentCodes
        version={historyVersion}
        onRestore={(restored) => dispatch({ kind: 'restore', state: restored })}
      />
    </>
  );
}
