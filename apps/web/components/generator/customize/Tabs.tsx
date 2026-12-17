import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react';

/**
 * Tabs, following the ARIA pattern: one tab stop, the arrow keys move between tabs and open them
 * (mirrored in right-to-left languages), Home and End go to the ends. Every panel stays in the
 * page, so a half-typed value or an error message is still there when coming back.
 */
export function Tabs({
  label,
  tabs,
}: {
  label: string;
  tabs: ReadonlyArray<{ id: string; label: string; content: ReactNode }>;
}) {
  const base = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    const last = tabs.length - 1;
    let next: number;
    if (event.key === 'ArrowRight') next = active + forward;
    else if (event.key === 'ArrowLeft') next = active - forward;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    next = next < 0 ? last : next > last ? 0 : next;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 gap-1 rounded-(--radius-input) bg-zinc-100 p-1 sm:grid-cols-6 dark:bg-zinc-900"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(element) => {
              refs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${tab.id}`}
            aria-controls={`${base}-panel-${tab.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="min-h-11 rounded-lg px-1 text-sm font-medium text-zinc-700 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent aria-selected:bg-white aria-selected:text-accent aria-selected:shadow-sm dark:text-zinc-300 dark:hover:text-zinc-100 dark:aria-selected:bg-zinc-800 dark:aria-selected:text-accent-on-dark"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${base}-panel-${tab.id}`}
          aria-labelledby={`${base}-tab-${tab.id}`}
          hidden={i !== active}
          className="flex flex-col gap-5"
        >
          {tab.content}
        </div>
      ))}
    </>
  );
}
