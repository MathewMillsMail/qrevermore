'use client';

import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useRef } from 'react';

import { NavLinks } from './NavLinks.tsx';

const buttonClass =
  'flex size-11 items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-300 dark:hover:bg-zinc-800';

/**
 * Menu button and sheet for small screens. A native modal dialog: the browser keeps the focus
 * inside, closes it on Escape and gives the focus back to the button.
 */
export function MobileMenu({ children }: { children?: ReactNode }) {
  const t = useTranslations();
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t('header.menu')}
        onClick={() => ref.current?.showModal()}
        className={buttonClass}
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        aria-label={t('header.menu')}
        // A click on the backdrop lands on the dialog itself, not on its content.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="my-0 ms-auto me-0 h-dvh max-h-none w-72 max-w-[85vw] bg-white text-zinc-900 shadow-xl backdrop:bg-zinc-950/50 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <div className="flex min-h-full flex-col gap-2 p-4">
          <button
            type="button"
            aria-label={t('header.closeMenu')}
            onClick={close}
            className={`self-end ${buttonClass}`}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <NavLinks className="flex flex-col gap-1" linkClass="px-3 text-base" onNavigate={close} />
          {children}
        </div>
      </dialog>
    </div>
  );
}
