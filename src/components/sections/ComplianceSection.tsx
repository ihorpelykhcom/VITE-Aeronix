import { motion } from 'motion/react';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';
import { StatCard } from '../ui/StatCard';
import { gridContainer, VIEWPORT_TALL } from '../../utils/motionVariants';

const QUALITY_ITEMS = [
  'Польоти за вимогами EASA Specific та методологією SORA',
  'Управління якістю й захист даних за ISO 9001 та ISO 27001',
  'Резервовані канали зв’язку та автоматичне повернення (RTH)',
  'Калібрування LiDAR і тепловізорів перед кожним проєктом',
  'Страхування відповідальності та погодження повітряного простору',
];

const COMPLIANCE_STATS = [
  { label: 'Точність геоприв’язки RTK/PPK', value: '±2 см' },
  { label: 'Зйомка за одну зміну', value: '400 га' },
  { label: 'Швидше за наземні бригади', value: '10×' },
  { label: 'Оцифровано площі (га)', value: '120 000+' },
];

export function ComplianceSection() {
  return (
    <section className="bg-surface border-b border-white/10">
      <div className="site-container section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12 sm:mb-14">
          <div className="lg:col-span-6">
            <Eyebrow tone="brand">Стандарти</Eyebrow>
            <SectionTitle className="mb-8">Якість і контроль</SectionTitle>
            <ul className="m-0 p-0 list-none divide-y divide-white/10 border-y border-white/10">
              {QUALITY_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-neutral-200"
                >
                  <span className="font-mono text-xs font-semibold text-brand-text shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 border border-white/10 bg-[#050608] p-6 sm:p-10 flex items-center justify-center min-h-[18rem] sm:min-h-[24rem]">
            <img
              alt="Прецизійний привод стабілізації та калібрування сенсорів Aeronix"
              className="block w-full max-w-xl h-auto object-contain mix-blend-lighten"
              src="/assets/home/compliance-machined-actuator.webp"
              loading="lazy"
            />
          </div>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-white/10 border border-white/10"
        >
          {COMPLIANCE_STATS.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              className="border-0 bg-surface-card"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
