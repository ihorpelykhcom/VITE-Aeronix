import { motion } from 'motion/react';
import { ActionLink } from '../ui/ActionLink';
import { EASE_OUT_EXPO } from '../../utils/motionVariants';

const HERO_STATS = [
  { value: '±2 см', label: 'Точність геоприв’язки RTK/PPK' },
  { value: '400 га', label: 'Максимальна площа за одну зміну' },
  { value: '10×', label: 'Швидше за наземні бригади' },
  { value: '120 000+', label: 'Гектарів оцифрованої території' },
];

export function HeroSection() {
  return (
    <section className="relative flex flex-col justify-between min-h-[84svh] lg:min-h-[86svh] bg-[#040507] border-b border-white/10 overflow-hidden pt-16 lg:pt-[72px]">
      {/* Crane-suspended drone anchored seamlessly to the top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] xl:w-[54%] flex justify-end overflow-hidden"
      >
        <motion.img
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          alt=""
          src="/assets/home/hero-suspended-container.webp"
          className="h-full w-auto max-w-none object-contain object-top mix-blend-lighten opacity-35 sm:opacity-55 lg:opacity-100 select-none"
        />
        {/* Clean dark scrim so mobile/tablet headline stays effortlessly legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040507] via-[#040507]/75 to-transparent lg:from-[#040507]/90 lg:via-[#040507]/20 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040507] to-transparent" />
      </div>

      {/* Main content */}
      <div className="site-container relative z-10 flex flex-1 items-center py-10 sm:py-14 lg:py-16">
        <div className="max-w-2xl xl:max-w-[44rem]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="m-0 mb-5 font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.14em] text-brand-text"
          >
            LiDAR · Тепловізія · Автономні БПЛА
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.05 }}
            className="m-0 font-display font-semibold text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] leading-[1.04] tracking-[-0.035em] text-white"
          >
            Промислова геодезія ±2 см та інспекції без зупинки об’єкта
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.12 }}
            className="m-0 mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-300"
          >
            Оцифровуємо кар’єри, порти, ЛЕП та енергетичні комплекси дронами з RTK/PPK і
            радіометричними тепловізорами. Передаємо готові хмари точок LAS, ортофотоплани та
            дефектівки з GPS-координатами.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.18 }}
            className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
          >
            <ActionLink to="/contact" variant="primary" size="xl" className="w-full sm:w-auto">
              Розрахувати місію
            </ActionLink>
            <ActionLink
              to="/#services"
              variant="white"
              size="xl"
              showArrow={false}
              className="w-full sm:w-auto"
            >
              Переглянути послуги
            </ActionLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="m-0 mt-8 font-mono text-xs text-neutral-400"
          >
            EASA Specific / SORA · ISO 9001 / 27001 · Експорт LAS, GeoTIFF, DXF
          </motion.p>
        </div>
      </div>

      {/* Bottom 4-column hairline stat strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#090a0d]/85 backdrop-blur-sm">
        <div className="site-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-white/10 lg:divide-y-0 lg:divide-x">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-5 sm:py-6 ${
                  idx % 2 === 1 ? 'pl-5 sm:pl-8 lg:pl-7 border-l border-white/10 lg:border-l-0' : 'pr-4 sm:pr-6'
                } ${idx > 0 ? 'lg:pl-7' : ''} ${idx < 3 ? 'lg:pr-6' : ''}`}
              >
                <strong className="block font-mono font-semibold tabular-nums text-2xl sm:text-3xl leading-none text-white">
                  {stat.value}
                </strong>
                <span className="mt-2 block text-xs sm:text-sm text-neutral-400 leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
