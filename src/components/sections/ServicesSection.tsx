import { Plus } from 'lucide-react';
import { SERVICES } from '../../data/services';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { ActionLink } from '../ui/ActionLink';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';

function cleanTag(tag: string) {
  return tag.replace(/^\(\d+\)\s*/, '');
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-surface-elevated border-b border-white/10">
      <div className="site-container section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <Eyebrow tone="brand">Послуги</Eyebrow>
            <SectionTitle>Промислові місії БПЛА</SectionTitle>
          </div>
          <p className="lg:col-span-5 m-0 text-sm sm:text-base leading-relaxed text-neutral-400">
            Оберіть напрям, щоб переглянути технічні параметри, формати видачі результатів і
            перейти до детального опису місії.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="1"
          className="border-t border-white/10"
        >
          {SERVICES.map((service) => (
            <AccordionItem
              key={service.id}
              value={service.id}
              className="border-b border-white/10 bg-transparent"
            >
              <AccordionTrigger className="grid w-full grid-cols-12 items-center gap-4 py-6 sm:py-8 px-1 text-left no-underline hover:no-underline hover:bg-white/[0.02] transition-colors [&_[data-slot=accordion-trigger-icon]]:hidden">
                <span className="col-span-2 md:col-span-1 font-mono text-sm sm:text-base font-semibold text-brand-text tabular-nums">
                  {service.number}
                </span>
                <span className="col-span-8 md:col-span-6 font-display font-semibold text-xl sm:text-2xl lg:text-3xl leading-tight tracking-tight text-white">
                  {service.title}
                </span>
                <span className="hidden md:block md:col-span-4 text-sm text-neutral-400 pr-4">
                  {service.bestFor.join(' · ')}
                </span>
                <span
                  aria-hidden="true"
                  className="col-span-2 md:col-span-1 flex justify-end text-neutral-300"
                >
                  <Plus className="size-6 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:text-brand-text" />
                </span>
              </AccordionTrigger>

              <AccordionContent className="pb-8 sm:pb-10 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start md:pl-[8.333%]">
                  <div className="md:col-span-5 overflow-hidden border border-white/10 bg-[#08090c] aspect-[16/10]">
                    <img
                      alt={service.title}
                      className="block w-full h-full object-cover"
                      src={service.cardImage}
                      loading="lazy"
                    />
                  </div>
                  <div className="md:col-span-7 flex flex-col justify-between gap-6">
                    <p className="m-0 text-sm sm:text-base leading-relaxed text-neutral-300">
                      {service.serviceType}
                    </p>
                    <ul className="m-0 p-0 list-none grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-y border-white/10 py-5">
                      {service.tags.map((tag, i) => (
                        <li
                          key={tag}
                          className="flex items-baseline gap-3 text-sm text-neutral-200"
                        >
                          <span className="font-mono text-xs text-brand-text shrink-0">
                            0{i + 1}
                          </span>
                          <span>{cleanTag(tag)}</span>
                        </li>
                      ))}
                    </ul>
                    <div>
                      <ActionLink to={`/services/${service.slug}`} variant="primary">
                        Детальніше про послугу
                      </ActionLink>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
