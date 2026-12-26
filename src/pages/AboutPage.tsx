import { BadgeCheck, Crosshair, FileChartColumn, Radar } from 'lucide-react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data/team';
import { VALUE_CARDS } from '../data/values';
import { Eyebrow } from '../components/ui/Eyebrow';
import { SectionTitle } from '../components/ui/SectionTitle';
import { StatCard } from '../components/ui/StatCard';
import { gridContainer, gridItem, VIEWPORT_ONCE, VIEWPORT_TALL } from '../utils/motionVariants';

const VALUE_ICONS = [BadgeCheck, Crosshair, Radar, FileChartColumn];

export function AboutPage() {
  return (
    <div>
      {/* Hero Intro */}
      <section className="bg-surface border-b border-white/10 page-header-pad">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-3 flex flex-row lg:flex-col items-end lg:items-start gap-5">
            <div className="overflow-hidden border border-white/10 bg-[#0b0d12] w-28 h-36 sm:w-44 sm:h-52 lg:w-full lg:h-auto lg:aspect-[4/5] shrink-0">
              <img
                alt="Тарас Коваленко, засновник і генеральний директор"
                className="block w-full h-full object-cover object-top"
                src="/assets/people/founder-ceo.webp"
              />
            </div>
            <div>
              <h2 className="m-0 font-display font-semibold text-lg text-white">
                Тарас Коваленко
              </h2>
              <p className="m-0 mt-1 font-mono text-xs text-neutral-400">
                Засновник і генеральний директор
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Eyebrow tone="brand">Про нас</Eyebrow>
            <SectionTitle as="h1" fluid>
              Інженерна аеророзвідка
            </SectionTitle>
            <p className="m-0 mt-6 text-base sm:text-lg leading-relaxed text-neutral-300">
              Aeronix виконує промисловий аеромоніторинг, LiDAR-геодезію та тепловізійні інспекції
              для енергетики, кар’єрів і агробізнесу. Замінюємо тривалі польові вимірювання точними
              польотами з RTK/PPK-прив’язкою ±2 см, щоб інженери отримували готові дані за лічені
              години.
            </p>

            <motion.div
              variants={gridContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 mt-10 sm:mt-12"
            >
              <StatCard label="Точність геоданих" value="±2 см" className="border-0" />
              <StatCard label="Виконаних місій" value="4500+" className="border-0" />
            </motion.div>
          </div>

          <div className="lg:col-span-3 lg:self-end overflow-hidden border border-white/10 bg-[#0b0d12] aspect-[4/3] lg:aspect-[4/5]">
            <img
              alt="Мобільний командний пункт Aeronix на базі вантажівки Scania з БПЛА на даху"
              className="block w-full h-full object-cover"
              src="/assets/about/company-scania-truck.webp"
            />
          </div>
        </div>
      </section>

      {/* Wide Photo */}
      <div className="bg-[#050608] border-b border-white/10">
        <div className="site-container py-0">
          <div className="h-64 sm:h-96 lg:h-[30rem] overflow-hidden border-x border-white/10">
            <img
              alt="Фахівчиня Aeronix обробляє LiDAR-дані на ноутбуці в ангарі під час підготовки дрона"
              className="block w-full h-full object-cover"
              src="/assets/about/warehouse-coordinator-laptop.webp"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="bg-surface-elevated border-b border-white/10">
        <div className="site-container section-pad">
          <div className="mb-12 sm:mb-14">
            <Eyebrow tone="brand">Принципи</Eyebrow>
            <SectionTitle>Наші цінності</SectionTitle>
          </div>

          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_TALL}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10"
          >
            {VALUE_CARDS.map((card, index) => {
              const Icon = VALUE_ICONS[index];
              return (
                <motion.article
                  key={card.title}
                  variants={gridItem}
                  className="bg-surface-card min-h-64 flex flex-col justify-between p-6 sm:p-7 gap-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden="true" className="size-8 text-brand-text" strokeWidth={1.5} />
                    <span className="font-mono text-xs text-neutral-500">0{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="m-0 mb-3 font-display font-semibold text-xl leading-snug text-white">
                      {card.title}
                    </h3>
                    <p className="m-0 text-sm leading-relaxed text-neutral-300">
                      {card.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-surface border-b border-white/10">
        <div className="site-container section-pad">
          <div className="mb-10 sm:mb-12">
            <Eyebrow tone="brand">Стратегія</Eyebrow>
            <SectionTitle>Автономне майбутнє</SectionTitle>
          </div>

          <div className="overflow-hidden border border-white/10 bg-[#0b0d12] mb-px h-64 sm:h-96 lg:h-[28rem]">
            <img
              alt="Інженер Aeronix у захисній касці перевіряє калібрування LiDAR-підвісу на дроні"
              className="block w-full h-full object-cover"
              src="/assets/about/cargo-rigging-specialist.webp"
              loading="lazy"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
            <article className="bg-surface-card p-7 sm:p-9 lg:p-10">
              <p className="m-0 mb-3 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                01 / Бачення
              </p>
              <h3 className="m-0 mb-4 font-display font-semibold text-2xl text-white">
                Безперервний контроль інфраструктури
              </h3>
              <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-300">
                Промислова інфраструктура, енергомережі та кар’єри контролюються автономно 24/7.
                Інженерні команди отримують оновлені 3D-моделі й теплові звіти за графіком без
                зупинки виробництва та ризику для персоналу.
              </p>
            </article>
            <article className="bg-surface-card p-7 sm:p-9 lg:p-10">
              <p className="m-0 mb-3 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                02 / Місія
              </p>
              <h3 className="m-0 mb-4 font-display font-semibold text-2xl text-white">
                Точні дані замість тижнів польових робіт
              </h3>
              <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-300">
                Скорочувати час інженерних вимірювань із тижнів до годин завдяки каліброваним
                LiDAR-сенсорам, радіометричній термографії та сертифікованим польотам за
                стандартами EASA/SORA.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface-elevated">
        <div className="site-container section-pad">
          <div className="mb-12 sm:mb-14">
            <Eyebrow tone="brand">Команда</Eyebrow>
            <SectionTitle>Експерти аеромоніторингу</SectionTitle>
          </div>

          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_TALL}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10"
          >
            {TEAM_MEMBERS.map((member) => (
              <motion.article key={member.name} variants={gridItem} className="bg-surface-card">
                <div className="overflow-hidden border-b border-white/10 bg-[#0b0d12] aspect-[4/5]">
                  <img
                    alt={member.name}
                    className="block w-full h-full object-cover object-top"
                    src={member.image}
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="m-0 font-display font-semibold text-lg text-white">
                    {member.name}
                  </h3>
                  <p className="m-0 mt-1 text-sm text-neutral-400">{member.role}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
