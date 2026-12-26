import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '../../data/site';
import { ActionLink } from '../ui/ActionLink';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

export function Navbar() {
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const { pathname } = useLocation();
  const menuOpen = menuPath === pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 lg:h-[72px] border-b border-white/10 bg-[#090a0d]/92 backdrop-blur-md">
      <div className="site-container flex h-full items-center justify-between gap-6">
        <Link
          className="flex items-center gap-3 font-display font-bold text-lg lg:text-xl tracking-tight text-neutral-100 no-underline transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4"
          to="/"
          onClick={() => setMenuPath(null)}
        >
          <span className="grid size-8 place-items-center bg-brand text-white shrink-0">
            <svg aria-hidden="true" className="size-4" viewBox="0 0 20 20">
              <path
                d="M7.5 0C7.5 4.142 4.142 7.5 0 7.5v5h7.5V20h5c0-4.142 3.358-7.5 7.5-7.5v-5h-7.5V0Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="tracking-[0.06em]">AERONIX</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Головна навігація"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {NAV_LINKS.map((item) => {
            const isCurrent = item.matchPath !== null && pathname.startsWith(item.matchPath);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isCurrent ? 'page' : undefined}
                className={`whitespace-nowrap px-3.5 py-2 text-sm font-medium no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 ${
                  isCurrent
                    ? 'text-white bg-white/[0.06]'
                    : 'text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <ActionLink
            to="/contact"
            variant="primary"
            size="default"
            aria-current={pathname === '/contact' ? 'page' : undefined}
          >
            Зв’язатися
          </ActionLink>
        </div>

        {/* Mobile navigation */}
        <Sheet open={menuOpen} onOpenChange={(open) => setMenuPath(open ? pathname : null)}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={menuOpen ? 'Закрити навігацію' : 'Відкрити навігацію'}
              className="lg:hidden border-white/15 bg-surface-elevated text-neutral-100"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(86vw,22rem)] border-l border-white/10 bg-surface-elevated p-6 text-neutral-100 lg:hidden"
          >
            <SheetHeader className="border-b border-white/10 pb-4">
              <SheetTitle className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                Навігація
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Мобільна навігація"
              className="mt-4 flex flex-col divide-y divide-white/10"
            >
              {NAV_LINKS.map((item) => {
                const isCurrent = item.matchPath !== null && pathname.startsWith(item.matchPath);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuPath(null)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`py-4 text-base font-medium no-underline transition-colors duration-150 ${
                      isCurrent ? 'text-brand-text' : 'text-neutral-200 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto pt-6">
              <ActionLink
                to="/contact"
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setMenuPath(null)}
              >
                Розрахувати місію
              </ActionLink>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
