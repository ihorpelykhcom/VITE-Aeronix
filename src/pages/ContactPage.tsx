import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { TextField } from '../components/forms/TextField';
import { TextAreaField } from '../components/forms/TextAreaField';
import { SubmitButton } from '../components/forms/SubmitButton';
import { Eyebrow } from '../components/ui/Eyebrow';
import { SectionTitle } from '../components/ui/SectionTitle';

const INQUIRY_TYPES = [
  'Індустріальне LiDAR-сканування',
  'Аеромоніторинг кар’єрів і ГЗК',
  'Інспекція нафтогазової інфраструктури',
  'Автономні док-станції (Drone-in-a-Box)',
  'Індивідуальна інженерна місія',
];

export function ContactPage() {
  const [selectedInquiries, setSelectedInquiries] = useState<string[]>([]);
  const [inquiryError, setInquiryError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleInquiry = (value: string) => {
    setInquiryError('');
    setSelectedInquiries((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    if (selectedInquiries.length === 0) {
      setInquiryError('Будь ласка, оберіть принаймні один тип запиту.');
      document.querySelector<HTMLElement>('#inquiry-options [role="checkbox"]')?.focus();
      return;
    }

    setSubmitted(false);
    setSubmitting(true);
    window.setTimeout(() => {
      form.reset();
      setSelectedInquiries([]);
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <section className="bg-surface page-header-pad pb-16 sm:pb-24">
      <div className="site-container">
        <header className="mb-12 max-w-3xl">
          <Eyebrow tone="brand">Контакти</Eyebrow>
          <SectionTitle as="h1" fluid>
            Обговоримо вашу місію
          </SectionTitle>
          <p className="m-0 mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Опишіть об’єкт і задачу — інженерна команда підготує оцінку місії, орієнтовний графік
            та перелік форматів даних.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-white/10 border border-white/10 items-stretch"
        >
          <fieldset
            id="inquiry-options"
            tabIndex={-1}
            aria-describedby={inquiryError ? 'inquiry-error' : undefined}
            className="lg:col-span-4 bg-surface-card p-6 sm:p-8 lg:p-9 m-0 min-w-0 border-0"
          >
            <legend className="sr-only">Тип запиту</legend>
            <div className="pb-4 mb-6 border-b border-white/10">
              <p className="m-0 mb-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                Крок 01
              </p>
              <h2 className="m-0 font-display font-semibold text-xl sm:text-2xl leading-tight text-white">
                Тип запиту<span className="text-brand-text">*</span>
              </h2>
            </div>

            <div className="grid gap-4">
              {INQUIRY_TYPES.map((type, idx) => {
                const checked = selectedInquiries.includes(type);
                const checkboxId = `inquiry-${idx}`;
                return (
                  <div key={type} className="flex items-start gap-3.5">
                    <Checkbox
                      id={checkboxId}
                      name="inquiry"
                      value={type}
                      checked={checked}
                      aria-invalid={inquiryError ? true : undefined}
                      aria-describedby={inquiryError ? 'inquiry-error' : undefined}
                      onCheckedChange={() => toggleInquiry(type)}
                      className="mt-0.5"
                    />
                    <Label
                      htmlFor={checkboxId}
                      className="cursor-pointer text-sm leading-snug text-neutral-200 select-none sm:text-base"
                    >
                      {type}
                    </Label>
                  </div>
                );
              })}
            </div>

            {inquiryError && (
              <p id="inquiry-error" className="text-red-400 text-sm mt-5 mb-0" role="alert">
                {inquiryError}
              </p>
            )}
          </fieldset>

          <div className="lg:col-span-8 bg-surface-elevated p-6 sm:p-8 lg:p-9 grid gap-6 min-w-0">
            <div className="pb-4 border-b border-white/10">
              <p className="m-0 mb-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
                Крок 02
              </p>
              <h2 className="m-0 font-display font-semibold text-xl sm:text-2xl leading-tight text-white">
                Параметри об’єкта
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <TextField
                label="Назва компанії*"
                name="company"
                placeholder="Назва компанії"
                required
                type="text"
              />
              <TextField
                label="Телефон*"
                name="phone"
                placeholder="+380 __ ___ __ __"
                required
                type="tel"
              />
            </div>

            <TextAreaField
              label="Деталі проєкту*"
              name="project"
              placeholder="Вкажіть тип об’єкта, площу в гектарах або довжину ліній, а також терміни виконання"
              required
              rows={5}
            />

            <SubmitButton disabled={submitting}>
              {submitting ? 'Надсилання…' : 'Надіслати запит'}
            </SubmitButton>

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-3 border border-emerald-500/30 bg-emerald-500/10 px-4 py-3.5 text-sm leading-relaxed text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <strong className="block font-semibold text-white">Запит успішно надіслано</strong>
                  Дякуємо! Інженерна команда зв’яжеться з вами протягом 1 робочого дня.
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
