import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { QUICK_LINKS } from '../../data/site';

export function Footer() {
  const { pathname } = useLocation();
  const isContact = pathname === '/contact';

  return (
    <footer id="contact" className="border-t border-white/10 bg-[#06070a]">
      <div className="site-container pt-14 sm:pt-20 pb-8">
        {/* Top CTA Band (omitted on /contact itself to avoid redundancy) */}
        {!isContact && (
          <Link
            to="/contact"
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-white/10 bg-surface-card p-8 sm:p-10 lg:p-12 text-neutral-100 no-underline transition-colors duration-150 hover:border-brand hover:bg-[#141724] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
          >
            <div className="max-w-2xl">
              <p className="m-0 mb-3 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                Нова місія
              </p>
              <h2 className="m-0 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] text-white">
                Обговорити інженерний проєкт
              </h2>
              <p className="m-0 mt-3 text-sm sm:text-base text-neutral-400">
                LiDAR-зйомка, тепловізійна інспекція інфраструктури та автономні док-станції.
              </p>
            </div>
            <span
              aria-hidden="true"
              className="grid size-14 sm:size-16 shrink-0 place-items-center bg-brand text-white transition-colors duration-150 group-hover:bg-brand-hover"
            >
              <ArrowUpRight className="size-7" strokeWidth={1.75} />
            </span>
          </Link>
        )}

        {/* Columns */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 border ${
            isContact ? '' : 'border-t-0'
          } border-white/10 bg-surface`}
        >
          <div className="p-7 sm:p-9 border-b md:border-b-0 md:border-r border-white/10">
            <p className="m-0 mb-5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
              Навігація
            </p>
            <nav className="flex flex-col gap-3" aria-label="Посилання у підвалі">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.label}
                  className="text-base font-medium text-neutral-200 no-underline transition-colors duration-150 hover:text-white w-fit focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
                  to={item.to}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="p-7 sm:p-9 border-b md:border-b-0 md:border-r border-white/10">
            <p className="m-0 mb-5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
              Спеціалізація
            </p>
            <ul className="m-0 p-0 list-none space-y-2.5 text-sm text-neutral-300">
              <li>Індустріальне LiDAR-сканування</li>
              <li>Аеромоніторинг кар’єрів і ГЗК</li>
              <li>Тепловізійна діагностика ЛЕП і ТП</li>
              <li>Автономні док-станції Drone-in-a-Box</li>
            </ul>
          </div>

          <div className="p-7 sm:p-9">
            <p className="m-0 mb-5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
              Оцінка робіт
            </p>
            <p className="m-0 max-w-xs text-sm leading-relaxed text-neutral-300">
              Надішліть площу об’єкта або протяжність ліній, щоб підготувати точний кошторис і формат видачі GIS / CAD.
            </p>
            <Link
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-text no-underline transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              to="/contact"
            >
              Перейти до форми запиту
              <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Link
          aria-label="Головна сторінка Aeronix"
          className="block my-8 sm:my-10 overflow-hidden focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4"
          to="/"
        >
          <img
            alt="Aeronix"
            className="block w-full max-w-full h-auto object-cover opacity-20 transition-opacity duration-200 hover:opacity-40"
            src="/assets/brand/aeronix-wordmark.webp"
          />
        </Link>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500">
          <p className="m-0">© 2026 Aeronix Autonomous Systems. Усі права захищено.</p>
          <p className="m-0 font-mono">EASA / SORA · RTK/PPK ±2 см · ISO 9001</p>
        </div>
      </div>
    </footer>
  );
}
