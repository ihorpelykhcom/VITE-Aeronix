import { motion } from 'motion/react';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';
import { gridContainer, gridItem, VIEWPORT_TALL } from '../../utils/motionVariants';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Планування місії',
    desc: 'Аналізуємо межі об’єкта, перепади висот і погоджуємо польотні дозволи за стандартами EASA/SORA.',
    img: '/assets/home/process-step-01-forklift.webp',
    alt: 'Схема планера для планування польотної місії',
  },
  {
    number: '02',
    title: 'Польовий обліт',
    desc: 'Розгортаємо RTK-базу та знімаємо до 400 га за зміну або десятки кілометрів ЛЕП без зупинки робіт.',
    img: '/assets/home/process-step-02-gantry-crane.webp',
    alt: 'Схема гексакоптера Aeronix із LiDAR-сканером під час лазерного обльоту',
  },
  {
    number: '03',
    title: 'Готові дані GIS / CAD',
    desc: 'Передаємо класифіковану хмару точок LAS, ортофотоплан GeoTIFF і тепловий звіт із GPS-координатами.',
    img: '/assets/home/process-step-03-container-trailer.webp',
    alt: 'Схема захищеного інспекційного дрона Aeronix із оптико-тепловізійною камерою',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="bg-surface-elevated border-b border-white/10">
      <div className="site-container section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <Eyebrow tone="brand">Процес</Eyebrow>
            <SectionTitle>Точність на кожному етапі</SectionTitle>
          </div>
          <p className="lg:col-span-5 m-0 text-sm sm:text-base leading-relaxed text-neutral-400">
            Прозора інженерна процедура від завантаження координат ділянки до передачі
            сертифікованої 3D-моделі у ваші GIS / CAD системи.
          </p>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/10 border border-white/10"
        >
          {PROCESS_STEPS.map((step) => (
            <motion.article
              key={step.number}
              variants={gridItem}
              className="flex flex-col bg-surface-card"
            >
              <div className="flex items-center justify-between px-6 sm:px-7 py-4 border-b border-white/10">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-text">
                  Етап {step.number}
                </span>
                <span className="font-mono text-xs text-neutral-500">
                  {step.number} / 03
                </span>
              </div>

              <div className="bg-[#050608] border-b border-white/10 p-6 sm:p-8 flex items-center justify-center aspect-[4/3]">
                <img
                  alt={step.alt}
                  className="block w-full h-full object-contain mix-blend-lighten"
                  src={step.img}
                  loading="lazy"
                />
              </div>

              <div className="flex-1 p-6 sm:p-7">
                <h3 className="m-0 mb-3 font-display font-semibold text-xl sm:text-2xl leading-snug text-white">
                  {step.title}
                </h3>
                <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-300">
                  {step.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
