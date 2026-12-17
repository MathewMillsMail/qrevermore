'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation.ts';

/** The site's main pages, in the header on large screens and in the menu sheet on phones. */
const NAV = [
  { key: 'generator', href: '/' },
  { key: 'batch', href: '/batch' },
  { key: 'reader', href: '/qr-code-reader' },
  { key: 'guides', href: '/guides' },
  { key: 'faq', href: '/#faq' },
] as const;

export function NavLinks({
  className,
  linkClass,
  onNavigate,
}: {
  className: string;
  linkClass: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  return (
    <nav aria-label={t('header.nav')} className={className}>
      <ul className="contents">
        {NAV.map(({ key, href }) => (
          <li key={key}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={
                pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined
              }
              className={`flex min-h-11 items-center rounded-lg font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent aria-[current]:text-accent dark:text-zinc-300 dark:hover:bg-zinc-800 dark:aria-[current]:text-accent-on-dark ${linkClass}`}
            >
              {t(`header.links.${key}`)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
