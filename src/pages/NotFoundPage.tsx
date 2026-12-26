import { ActionLink } from '../components/ui/ActionLink';

export function NotFoundPage() {
  return (
    <section className="site-container page-header-pad pb-20 grid min-h-[60svh] place-content-center place-items-center text-center">
      <p className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-brand-text mb-4">
        Помилка маршруту
      </p>
      <h1 className="m-0 font-mono font-semibold tabular-nums text-7xl sm:text-9xl leading-none tracking-tight text-white">
        404
      </h1>
      <h2 className="m-0 mt-6 font-display font-semibold text-2xl sm:text-3xl leading-tight text-neutral-100">
        Сторінку не знайдено
      </h2>
      <p className="my-5 max-w-md text-base leading-relaxed text-neutral-400">
        Сторінка, яку ви шукаєте, не існує або була переміщена.
      </p>
      <ActionLink to="/" variant="primary" size="lg">
        На головну
      </ActionLink>
    </section>
  );
}
