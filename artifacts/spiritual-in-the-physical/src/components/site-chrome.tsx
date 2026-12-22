import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;
const LOGO = `${BASE}logo.png`;

export function Mark({ className = '' }: { className?: string }) {
  // Logo crop: show infinity loops only; wordmark is set in live type.
  return (
    <div className={`relative aspect-[1000/450] shrink-0 overflow-hidden ${className}`}>
      <img
        src={LOGO}
        alt="Spiritual in the Physical logo"
        width={1000}
        height={666}
        className="absolute left-0 top-0 h-auto w-full max-w-none"
      />
    </div>
  );
}

export function getNavItems(isHome: boolean) {
  const prefix = isHome ? '' : BASE;
  return [
    ['Services', `${prefix}#services`],
    ['About', `${prefix}#about`],
    ['Blog', `${BASE}blog/`],
    ['Contact', `${prefix}#contact`],
    ['Shop', `${prefix}#shop`],
  ] as const;
}

export function SiteHeader({
  isHome = false,
  activePath,
}: {
  isHome?: boolean;
  activePath?: 'blog';
}) {
  const [open, setOpen] = useState(false);
  const nav = getNavItems(isHome);
  const homeHref = isHome ? '#top' : BASE;
  const contactHref = isHome ? '#contact' : `${BASE}#contact`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href={homeHref} className="mr-3 flex min-w-0 items-center gap-2" data-testid="link-home">
          <Mark className="w-12" />
          <span className="min-w-0 font-serif text-base font-bold leading-tight text-primary sm:text-lg">
            Spiritual in the Physical
          </span>
        </a>
        <nav className="hidden shrink-0 items-center gap-6 md:flex lg:gap-8">
          {nav.map(([l, h]) => {
            const isCurrent = activePath === 'blog' && l === 'Blog';
            return (
              <a
                key={h}
                href={h}
                aria-current={isCurrent ? 'page' : undefined}
                className={`text-sm transition hover:text-primary ${
                  isCurrent ? 'font-semibold text-primary' : 'text-muted-foreground'
                }`}
                data-testid={`link-nav-${l.toLowerCase()}`}
              >
                {l}
              </a>
            );
          })}
          <a
            href={contactHref}
            className="rounded-md bg-primary px-5 py-2 text-sm text-primary-foreground transition hover:opacity-90"
            data-testid="button-nav-enquire"
          >
            Say hello
          </a>
        </nav>
        <button
          className="flex h-10 w-10 shrink-0 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          data-testid="button-menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="flex flex-col gap-1 border-t border-border/60 bg-background px-5 pb-4 md:hidden">
          {nav.map(([l, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="py-3 font-serif text-xl"
              data-testid={`link-mobile-${l.toLowerCase()}`}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export function SiteFooter({ isHome = false }: { isHome?: boolean }) {
  const nav = getNavItems(isHome);
  return (
    <footer className="bg-[hsl(232_45%_14%)] px-5 py-12 text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <a href={isHome ? '#top' : BASE} className="flex items-center gap-3">
          <Mark className="w-14 rounded bg-background p-1" />
          <span className="font-serif text-xl font-bold text-primary-foreground">
            Spiritual in the Physical
          </span>
        </a>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary-foreground/80">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="hover:text-white" data-testid={`link-footer-${l.toLowerCase()}`}>
              {l}
            </a>
          ))}
        </nav>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary-foreground/80">
          <a href={`${BASE}privacy-policy/`} className="hover:text-white" data-testid="link-footer-privacy">
            Privacy Policy
          </a>
          <a href={`${BASE}terms/`} className="hover:text-white" data-testid="link-footer-terms">
            Terms
          </a>
          <a href={`${BASE}disclosures/`} className="hover:text-white" data-testid="link-footer-disclosures">
            Disclosures
          </a>
        </nav>
        <p className="text-xs text-primary-foreground/70">
          &copy; {new Date().getFullYear()} Megan Walsh. Spiritual in the Physical.
        </p>
      </div>
    </footer>
  );
}
