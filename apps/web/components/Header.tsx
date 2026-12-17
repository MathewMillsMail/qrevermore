import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { Link } from '@/i18n/navigation.ts';
import { BRAND } from '@/lib/brand.ts';

import { LanguageSwitcher } from './LanguageSwitcher.tsx';
import { Logo } from './Logo.tsx';
import { MobileMenu } from './MobileMenu.tsx';
import { NavLinks } from './NavLinks.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

/**
 * Logo, main pages, language and theme. On small screens the pages move to a menu sheet.
 * `install` is the place for the "Install the app" button: in the bar on large screens, at the
 * end of the sheet on small ones.
 */
export async function Header({ install }: { install?: ReactNode }) {
  const t = await getTranslations();
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center gap-1 px-4 py-2">
        <Link
          href="/"
          className="me-auto flex min-h-11 items-center gap-2 rounded-lg pe-2 font-semibold focus-visible:outline-2 focus-visible:outline-accent"
          aria-label={t('header.home', { name: BRAND.name })}
        >
          <Logo className="size-8" />
          <span className="hidden text-lg tracking-tight sm:inline">{BRAND.name}</span>
        </Link>
        <NavLinks className="hidden lg:flex" linkClass="px-3 text-sm" />
        {install && <div className="hidden lg:block">{install}</div>}
        <LanguageSwitcher />
        <ThemeToggle />
        <MobileMenu>{install}</MobileMenu>
      </div>
    </header>
  );
}
