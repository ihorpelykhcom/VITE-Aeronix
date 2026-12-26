import { Plus } from 'lucide-react';
import { ActionLink } from '../ui/ActionLink';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

const FAQ_ITEMS = [
  {
    q: 'Яку площу або протяжність ви знімаєте за один день?',
    a: 'За одну польотну зміну один екіпаж знімає до 400 га площі для геодезії, до 40 км ліній електропередачі для термографії або до 1 500 га полів для мультиспектрального моніторингу.',
  },
  {
    q: 'Яку точність забезпечує LiDAR і фотограмметрія?',
    a: 'Завдяки наземним базовим станціям RTK/PPK та каліброваним сенсорам ми забезпечуємо планову та висотну точність ±2 см без масового закладання опорних марок.',
  },
  {
    q: 'Чи потрібно зупиняти роботу кар’єру або знеструмлювати ЛЕП?',
    a: 'Ні. Повітряна зйомка виконується безконтактно: кар’єрна техніка працює у штатному режимі, а тепловізійна інспекція ЛЕП і підстанцій проводиться під робочим навантаженням.',
  },
  {
    q: 'У яких форматах ми отримуємо результати?',
    a: 'Передаємо класифіковані хмари точок (.las/.laz), ортофотоплани (.tif), цифрові моделі рельєфу, креслення (.dxf/.dwg), карти для техніки (.shp/ISOXML) та теплові звіти з GPS-прив’язкою дефектів.',
  },
  {
    q: 'Як ви забезпечуєте законність польотів BVLOS?',
    a: 'Усі місії виконують сертифіковані пілоти за правилами EASA (категорія Specific / SORA) та Державіаслужби України з повним страхуванням цивільної відповідальності.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-surface-elevated border-b border-white/10">
      <div className="site-container section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Eyebrow tone="brand">Питання</Eyebrow>
            <SectionTitle>Часті питання</SectionTitle>
            <p className="m-0 mt-5 text-sm sm:text-base leading-relaxed text-neutral-400">
              Короткі відповіді щодо точності RTK/PPK, форматів видачі даних та дозволів на
              польоти над промисловими об’єктами.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="multiple" className="border-t border-white/10">
              {FAQ_ITEMS.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="items-center justify-between gap-6 py-5 sm:py-6 px-1 text-left text-base sm:text-lg font-medium text-neutral-100 no-underline hover:no-underline hover:text-white transition-colors [&_[data-slot=accordion-trigger-icon]]:hidden">
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-semibold text-brand-text shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item.q}</span>
                    </span>
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 text-neutral-400 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:text-brand-text"
                    />
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-8 sm:pl-9 pr-4 text-sm sm:text-base leading-relaxed text-neutral-300">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Clean Solid Brand CTA Band */}
        <div className="mt-14 sm:mt-16 bg-brand p-7 sm:p-10 lg:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="m-0 font-display font-semibold text-2xl sm:text-3xl leading-tight text-white">
              Потрібен розрахунок місії?
            </h3>
            <p className="m-0 mt-2.5 text-sm sm:text-base leading-relaxed text-indigo-100">
              Надішліть межі ділянки або протяжність ЛЕП — підготуємо кошторис, терміни вильоту та
              приклад звіту за 1 робочий день.
            </p>
          </div>
          <ActionLink to="/contact" variant="white" size="xl" className="shrink-0">
            Обговорити задачу
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
