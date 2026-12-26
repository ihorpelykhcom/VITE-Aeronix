import { useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Clock3, ScanLine, Target, type LucideIcon } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { SERVICES } from '../data/services';
import { ActionLink } from '../components/ui/ActionLink';
import { Eyebrow } from '../components/ui/Eyebrow';
import { SectionTitle } from '../components/ui/SectionTitle';
import { TextField } from '../components/forms/TextField';
import { TextAreaField } from '../components/forms/TextAreaField';
import { SubmitButton } from '../components/forms/SubmitButton';
import { NotFoundPage } from './NotFoundPage';
import { gridContainer, gridItem, VIEWPORT_TALL } from '../utils/motionVariants';

function ServiceFactCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.article
      variants={gridItem}
      className="bg-surface-card p-6 sm:p-7 flex flex-col justify-between gap-6"
    >
      <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
        <Icon aria-hidden="true" className="size-6 text-brand-text shrink-0" strokeWidth={1.75} />
        <h2 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-neutral-300">
          {title}
        </h2>
      </div>
      {children}
    </motion.article>
  );
}

function CopyHeading({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <h2
      className={`mt-12 mb-4 font-display font-semibold text-2xl sm:text-3xl leading-snug tracking-tight text-white ${className}`}
    >
      {children}
    </h2>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!service) {
    return <NotFoundPage />;
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    setSubmitted(false);
    setSubmitting(true);
    window.setTimeout(() => {
      form.reset();
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <div>
      {/* Full-bleed Photo Hero */}
      <section className="relative flex items-end min-h-[26rem] sm:min-h-[30rem] lg:min-h-[34rem] bg-[#06070a] border-b border-white/10 overflow-hidden pt-28 pb-12 sm:pb-16">
        <img
          alt=""
          aria-hidden="true"
          src={service.heroImage}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-[#06070a]/70 to-[#06070a]/45"
        />
        <div className="site-container relative z-10">
          <Eyebrow tone="brand">Послуга {service.number} / 04</Eyebrow>
          <SectionTitle as="h1" fluid className="max-w-4xl">
            {service.title}
          </SectionTitle>
        </div>
      </section>

      {/* Facts Strip */}
      <section className="bg-surface-elevated border-b border-white/10">
        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="site-container py-10 sm:py-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            <ServiceFactCard icon={Clock3} title="Тривалість">
              <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-200">
                {service.duration}
              </p>
            </ServiceFactCard>

            <ServiceFactCard icon={ScanLine} title="Тип послуги">
              <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-200">
                {service.serviceType}
              </p>
            </ServiceFactCard>

            <ServiceFactCard icon={Target} title="Оптимально для">
              <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-200">
                {service.bestFor.join(' · ')}
              </p>
            </ServiceFactCard>
          </div>
        </motion.div>
      </section>

      {/* Content + Sticky Form */}
      <section className="bg-surface">
        <div className="site-container section-pad grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <article className="lg:col-span-7 flex flex-col items-start">
            <CopyHeading className="mt-0">Огляд</CopyHeading>
            <p className="m-0 text-base sm:text-lg leading-relaxed text-neutral-300">
              {service.overview}
            </p>

            <CopyHeading>Що ми робимо</CopyHeading>
            <p className="m-0 text-base sm:text-lg leading-relaxed text-neutral-300">
              {service.whatWeDo}
            </p>

            <CopyHeading>Як ми працюємо</CopyHeading>
            <ul className="m-0 p-0 list-none w-full divide-y divide-white/10 border-y border-white/10">
              {service.howWeWork.map((item, idx) => (
                <li
                  key={item}
                  className="py-4 flex items-baseline gap-4 text-sm sm:text-base leading-relaxed text-neutral-200"
                >
                  <span className="font-mono text-xs font-semibold text-brand-text shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <CopyHeading>Ключові переваги</CopyHeading>
            <ul className="pl-6 m-0 list-disc space-y-2.5 text-sm sm:text-base leading-relaxed text-neutral-300">
              {service.keyBenefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="mt-12">
              <ActionLink to={`/services/${service.nextSlug}`} variant="secondary" size="lg">
                Наступна послуга
              </ActionLink>
            </div>
          </article>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 border border-white/10 bg-surface-card p-6 sm:p-8 grid gap-5 lg:sticky lg:top-24"
          >
            <div className="pb-4 border-b border-white/10">
              <p className="m-0 mb-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                Заявка
              </p>
              <h2 className="m-0 font-display font-semibold text-2xl leading-tight text-white">
                Замовити розрахунок
              </h2>
            </div>

            <TextField
              label="Повне ім’я*"
              name="name"
              autoComplete="name"
              placeholder="Ваше ім’я"
              required
              type="text"
            />

            <TextField
              label="Робочий email*"
              name="email"
              autoComplete="email"
              placeholder="name@company.ua"
              required
              type="email"
            />

            <TextAreaField
              label="Деталі проєкту*"
              name="project"
              placeholder="Вкажіть площу (га), протяжність ЛЕП (км) або бажаний формат даних"
              required
              rows={5}
            />

            <SubmitButton disabled={submitting}>
              {submitting ? 'Надсилання…' : 'Надіслати запит'}
            </SubmitButton>
            <p className="m-0 text-xs leading-relaxed text-neutral-500">
              Відповімо з орієнтовним кошторисом та строками виїзду протягом 1 робочого дня.
            </p>

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-3 border border-emerald-500/30 bg-emerald-500/10 px-4 py-3.5 text-sm leading-relaxed text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <strong className="block font-semibold text-white">Заявку успішно надіслано</strong>
                  Дякуємо! Наш інженер зв’яжеться з вами найближчим часом.
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
