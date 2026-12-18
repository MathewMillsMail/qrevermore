import { Link } from '@/i18n/navigation.ts';

/** FAQ as plain HTML (readable without JavaScript), matching the FAQPage JSON-LD. */
export function Faq({
  title,
  items,
  more,
}: {
  title: string;
  items: ReadonlyArray<{ q: string; a: string }>;
  /** The page with all the questions. */
  more?: { href: string; label: string };
}) {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <dl className="mt-4 flex flex-col gap-4">
        {items.map(({ q, a }) => (
          <div key={q}>
            <dt className="font-medium">{q}</dt>
            <dd className="mt-1 text-zinc-700 dark:text-zinc-300">{a}</dd>
          </div>
        ))}
      </dl>
      {more && (
        <Link
          href={more.href}
          className="mt-3 inline-flex min-h-11 items-center font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-accent-on-dark"
        >
          {more.label}
        </Link>
      )}
    </section>
  );
}
