import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PRICING_TIERS } from '../data/pricing';
import { ActionLink } from '../components/ui/ActionLink';
import { Eyebrow } from '../components/ui/Eyebrow';
import { SectionTitle } from '../components/ui/SectionTitle';
import { gridContainer, gridItem, VIEWPORT_TALL } from '../utils/motionVariants';

export function PricingPage() {
  return (
    <section className="bg-surface page-header-pad pb-16 sm:pb-24">
      <div className="site-container">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <Eyebrow tone="brand">Тарифи</Eyebrow>
          <SectionTitle as="h1" fluid>
            Формати роботи та орієнтовна вартість
          </SectionTitle>
          <p className="m-0 mt-5 text-base sm:text-lg leading-relaxed text-neutral-300">
            Підсумковий бюджет залежить від площі ділянки, протяжності ЛЕП, складності рельєфу та
            потрібних форматів видачі GIS / CAD.
          </p>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/10 border border-white/10"
        >
          {PRICING_TIERS.map((tier, idx) => (
            <motion.article
              key={tier.name}
              variants={gridItem}
              className={`flex flex-col justify-between p-7 sm:p-9 gap-8 ${
                tier.featured && !tier.enterprise
                  ? 'bg-[#141724] border-t-2 border-t-brand'
                  : 'bg-surface-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                    Формат 0{idx + 1}
                  </span>
                  {tier.featured && !tier.enterprise && (
                    <span className="font-mono text-xs text-neutral-300">Основний</span>
                  )}
                </div>

                <h2 className="m-0 font-display font-semibold text-2xl leading-tight text-white">
                  {tier.name}
                </h2>

                <div className="mt-6 pb-6 border-b border-white/10">
                  <strong
                    className={`block font-mono font-semibold tabular-nums leading-none tracking-tight ${
                      tier.enterprise
                        ? 'text-2xl sm:text-3xl text-brand-text'
                        : 'text-4xl sm:text-5xl text-white'
                    }`}
                  >
                    {tier.price}
                  </strong>
                  <p className="m-0 mt-2 text-sm text-neutral-400">
                    {tier.unit ? `Орієнтовно ${tier.unit}` : 'Розрахунок під об’єкт'}
                  </p>
                </div>

                <p className="m-0 mt-6 text-sm sm:text-base leading-relaxed text-neutral-300">
                  {tier.description}
                </p>

                <ul className="m-0 mt-6 p-0 list-none space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-neutral-200 leading-snug"
                    >
                      <Check
                        aria-hidden="true"
                        className="size-4 shrink-0 text-brand-text mt-0.5"
                        strokeWidth={2.25}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ActionLink
                to="/contact"
                fullWidth
                variant={tier.featured ? 'primary' : 'secondary'}
                size="xl"
              >
                Замовити розрахунок
              </ActionLink>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
