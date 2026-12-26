const INDUSTRIES = [
  { name: 'ORELINE', sector: 'Гірнича справа', logo: '/assets/industries/oreline.png' },
  { name: 'VOLTERA', sector: 'Енергетика', logo: '/assets/industries/voltera.png' },
  { name: 'PORTWAVE', sector: 'Порти й термінали', logo: '/assets/industries/portwave.png' },
  { name: 'PETROCORE', sector: 'Нафтогазова галузь', logo: '/assets/industries/petrocore.png' },
  { name: 'TERRAAXIS', sector: 'Інфраструктура', logo: '/assets/industries/terraaxis.png' },
  { name: 'AGROFIELD', sector: 'Агробізнес', logo: '/assets/industries/agrofield.png' },
];

export function IndustriesStrip() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="border-b border-white/10 bg-surface-elevated"
    >
      <div className="site-container py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <h2
            id="industries-heading"
            className="m-0 font-mono text-xs font-medium uppercase tracking-[0.14em] text-neutral-400"
          >
            Сектори застосування
          </h2>
          <p className="m-0 text-xs sm:text-sm text-neutral-500">
            Промислові підприємства, які переходять на автономний моніторинг
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-2 gap-x-8 gap-y-7 p-0 sm:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry.name}
              className="group flex flex-col items-center justify-center gap-2.5 py-2 text-center"
            >
              <img
                src={industry.logo}
                alt={industry.name}
                className="h-7 sm:h-8 w-auto max-w-[10.5rem] object-contain opacity-75 transition-opacity duration-150 group-hover:opacity-100"
                loading="lazy"
              />
              <span className="text-[11px] font-medium text-neutral-500 leading-tight transition-colors duration-150 group-hover:text-neutral-300">
                {industry.sector}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
