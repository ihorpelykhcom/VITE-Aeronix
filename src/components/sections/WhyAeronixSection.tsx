import { motion } from 'motion/react';
import { ActionLink } from '../ui/ActionLink';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';
import { gridContainer, gridItem, VIEWPORT_TALL } from '../../utils/motionVariants';

const SPEED_ITEMS = [
  { num: '01', text: 'До 400 га лазерної зйомки за одну польотну зміну' },
  { num: '02', text: 'Точність RTK/PPK ±2 см на складному рельєфі' },
  { num: '03', text: 'Десятки кілометрів ЛЕП на день без знеструмлення' },
  { num: '04', text: 'Хмари точок LAS, ортофотоплани та теплові звіти' },
];

export function WhyAeronixSection() {
  return (
    <section id="about" className="bg-surface border-b border-white/10">
      <div className="site-container section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-8">
            <Eyebrow tone="brand">Чому Aeronix</Eyebrow>
            <SectionTitle>
              Скорочуємо час інспекцій із тижнів до лічених годин
            </SectionTitle>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ActionLink to="/about" variant="secondary">
              Про компанію
            </ActionLink>
          </div>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-px bg-white/10 border border-white/10"
        >
          {/* Main Atmospheric LiDAR Photo Card */}
          <motion.article
            variants={gridItem}
            className="md:col-span-2 xl:col-span-6 relative overflow-hidden bg-[#06070a] min-h-[28rem] sm:min-h-[34rem] flex flex-col justify-end"
          >
            <img
              alt="Нічне LiDAR-сканування контейнерного терміналу дроном Aeronix"
              className="absolute inset-0 w-full h-full object-cover"
              src="/assets/home/why-speed-container-terminal.webp"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-[#06070a]/70 to-transparent"
            />
            <div className="relative z-10 p-7 sm:p-9">
              <p className="m-0 mb-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                Швидкість
              </p>
              <h3 className="m-0 mb-5 font-display font-semibold text-2xl sm:text-3xl leading-tight text-white">
                Промислова продуктивність без зупинки робіт
              </h3>
              <ul className="m-0 p-0 list-none divide-y divide-white/12 border-t border-white/12">
                {SPEED_ITEMS.map((item) => (
                  <li
                    key={item.num}
                    className="py-3 flex items-baseline gap-4 text-sm sm:text-base text-neutral-200"
                  >
                    <span className="font-mono text-xs font-semibold text-brand-text shrink-0">
                      {item.num}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          {/* Field Deployment Photo Card */}
          <motion.article
            variants={gridItem}
            className="md:col-span-1 xl:col-span-3 flex flex-col bg-surface-card"
          >
            <div className="overflow-hidden border-b border-white/10 aspect-[4/3] lg:aspect-auto lg:h-64 shrink-0 bg-[#08090c]">
              <img
                alt="Виліт дрона Aeronix із мобільного командного пункту у бетонному боксі"
                className="w-full h-full object-cover"
                src="/assets/home/why-loading-bay-truck.webp"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 gap-6">
              <div>
                <p className="m-0 mb-2 font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                  Безперервність
                </p>
                <h3 className="m-0 mb-3 font-display font-semibold text-xl leading-snug text-white">
                  Мобільний командний пункт
                </h3>
                <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-300">
                  Знімаємо кар’єри без зупинки техніки та знаходимо перегрів контактів до
                  аварійного відключення.
                </p>
              </div>
              <p className="m-0 font-mono text-xs text-neutral-500">
                Виїзд екіпажу · Розгортання за 15 хв
              </p>
            </div>
          </motion.article>

          {/* Engineering Hardware Card */}
          <motion.article
            variants={gridItem}
            className="md:col-span-1 xl:col-span-3 flex flex-col justify-between bg-[#08090d] relative overflow-hidden min-h-[24rem] p-6 sm:p-7"
          >
            <div className="relative z-10">
              <p className="m-0 mb-2 font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                Сертифікація
              </p>
              <h3 className="m-0 font-display font-semibold text-xl sm:text-2xl leading-snug text-white">
                Стандарт EASA Specific
              </h3>
            </div>
            <div className="relative my-4 flex-1 flex items-center justify-center min-h-48">
              <img
                alt="Безщітковий роторний вузол AX-850 для LiDAR-модуля Aeronix"
                className="max-h-60 w-auto object-contain mix-blend-lighten opacity-90"
                src="/assets/home/why-proven-machined-rotor.webp"
                loading="lazy"
              />
            </div>
            <p className="m-0 relative z-10 text-sm leading-relaxed text-neutral-300">
              Працюємо за методологією SORA з каліброваними LiDAR-сенсорами та радіометричними
              тепловізорами.
            </p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
