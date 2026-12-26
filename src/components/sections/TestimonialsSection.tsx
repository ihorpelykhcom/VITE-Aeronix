import { motion } from 'motion/react';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';
import { gridContainer, gridItem, VIEWPORT_TALL } from '../../utils/motionVariants';

const TESTIMONIALS = [
  {
    name: 'LiDAR-зйомка кар’єру',
    role: 'Маркшейдерські роботи',
    img: '/assets/people/testimonial-michael-anderson.webp',
    alt: 'Фахівець із маркшейдерської аерозйомки',
    quote:
      '«LiDAR-зйомка кар’єру допомагає оновлювати геопросторові дані та готувати хмари точок для маркшейдерської команди без зупинки самоскидів.»',
    stats: [
      { label: 'Скорочення часу', value: '12×' },
      { label: 'Точність геоданих', value: '±2 см' },
    ],
  },
  {
    name: 'Інспекція ЛЕП',
    role: 'Тепловізійний моніторинг',
    img: '/assets/people/testimonial-julian-hayes.webp',
    alt: 'Інженер тепловізійної діагностики енергомереж',
    quote:
      '«Тепловізійний обліт ліній електропередач допомагає визначити ділянки для додаткової перевірки та передати точні координати ремонтній команді.»',
    stats: [
      { label: 'Довжина ділянки', value: '120 км' },
      { label: 'Аномалії до перевірки', value: '43' },
    ],
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-surface border-b border-white/10">
      <div className="site-container section-pad">
        <div className="mb-12 sm:mb-14 max-w-2xl">
          <Eyebrow tone="brand">Напрями робіт</Eyebrow>
          <SectionTitle>Приклади застосування</SectionTitle>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.map((t) => (
            <motion.article
              key={t.name}
              variants={gridItem}
              className="flex flex-col justify-between border border-white/10 bg-surface-card"
            >
              <div className="p-6 sm:p-8 lg:p-9 flex flex-col gap-6 flex-1">
                <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                  <div className="size-16 sm:size-20 overflow-hidden border border-white/10 bg-[#0b0d12] shrink-0">
                    <img
                      alt={t.alt}
                      className="block w-full h-full object-cover object-top"
                      src={t.img}
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="m-0 font-display font-semibold text-lg text-white">
                      {t.name}
                    </h3>
                    <p className="m-0 mt-1 font-mono text-xs text-neutral-400">
                      {t.role}
                    </p>
                  </div>
                </div>

                <blockquote className="m-0 font-display font-medium text-lg sm:text-xl leading-relaxed text-neutral-100">
                  {t.quote}
                </blockquote>
              </div>

              <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-[#0d1016]">
                {t.stats.map((s) => (
                  <div key={s.label} className="p-5 sm:p-6">
                    <strong className="block font-mono font-semibold tabular-nums text-2xl sm:text-3xl leading-none text-white">
                      {s.value}
                    </strong>
                    <span className="mt-2 block text-xs sm:text-sm text-neutral-400">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
