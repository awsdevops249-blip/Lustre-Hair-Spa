import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, MessageCircle, X } from 'lucide-react';
import {
  SIGNATURE_SERVICES,
  ServiceCategory,
  ServiceItem,
  buildDirectWhatsAppUrl,
} from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { EditorialReveal, GoldLineSweep, LUXURY_EASE, TiltCard } from './LuxuryMotion';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Spa & Scalp',
  'Repair & Smoothing',
  'Colour & Styling',
];

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredServices =
    activeCategory === 'All'
      ? SIGNATURE_SERVICES
      : SIGNATURE_SERVICES.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const handleChooseForForm = (serviceTitle: string) => {
    setSelectedService(null);
    onSelectServiceForBooking(serviceTitle);
  };

  return (
    <section
      id="services"
      className="relative border-t border-[#29251F]/10 bg-[#F2EDE4] py-20 text-[#29251F] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
              Signature Services Menu
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#18271F] sm:text-4xl lg:text-5xl">
              Curated hair therapies, colour artistry &amp; styling rituals.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#29251F]/75">
              Indicative sample starting prices are listed below and confirmed after your
              in-salon consultation based on hair length and density.
            </p>
          </EditorialReveal>
        </div>

        <GoldLineSweep className="my-8" />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#29251F]/10 pb-4"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18271F] ${
                  isActive
                    ? 'bg-[#18271F] text-[#F2EDE4]'
                    : 'border border-[#29251F]/15 bg-transparent text-[#29251F]/80 hover:border-[#C6A477] hover:text-[#18271F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredServices.map((service, idx) => (
            <EditorialReveal key={service.id} delay={(idx % 3) * 0.06}>
              <TiltCard className="h-full">
                <article className="group flex h-full flex-col border border-[#29251F]/12 bg-[#FAF7F2] transition-colors duration-300 hover:border-[#C6A477]">
                  {/* Distinct Focal Image Frame */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#18271F]">
                    {service.image ? (
                      <LuxuryImage
                        src={service.image}
                        alt={`${service.title} luxury hair ritual at LUSTRE HAIR SPA`}
                        className={`h-full w-full object-cover ${service.imageFocus} transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                    ) : service.id === 'keratin-treatment' ? (
                      <div
                        role="img"
                        aria-label={`${service.title} thermal protein infusion editorial illustration`}
                        className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111C16] via-[#18271F] to-[#1F3127] transition-transform duration-700 ease-out group-hover:scale-105"
                      >
                        <svg
                          viewBox="0 0 400 300"
                          className="h-full w-full"
                          fill="none"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="keratinStream" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#DEC49D" stopOpacity="0.85" />
                              <stop offset="50%" stopColor="#C6A477" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#18271F" stopOpacity="0.05" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M90 0 C 95 90, 82 190, 96 300"
                            stroke="url(#keratinStream)"
                            strokeWidth="2.5"
                          />
                          <path
                            d="M140 0 C 148 100, 134 195, 146 300"
                            stroke="url(#keratinStream)"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M200 0 C 206 110, 194 205, 202 300"
                            stroke="#DEC49D"
                            strokeOpacity="0.65"
                            strokeWidth="3"
                          />
                          <path
                            d="M260 0 C 254 100, 266 195, 254 300"
                            stroke="url(#keratinStream)"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M310 0 C 305 90, 318 190, 304 300"
                            stroke="url(#keratinStream)"
                            strokeWidth="2.5"
                          />
                          <line x1="40" y1="150" x2="360" y2="150" stroke="#C6A477" strokeOpacity="0.22" strokeWidth="1" />
                        </svg>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                          <span className="text-[11px] font-medium tracking-[0.24em] text-[#C6A477] uppercase">
                            {service.editorialEyebrow ?? 'Thermal Protein Infusion'}
                          </span>
                          <span className="mt-1.5 font-serif text-2xl tracking-[0.06em] text-[#F2EDE4]">
                            {service.editorialTitle ?? 'Mirror-Smooth Silk Seal'}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div
                        role="img"
                        aria-label={`${service.title} bespoke champagne balayage editorial illustration`}
                        className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111C16] via-[#18271F] to-[#24372C] transition-transform duration-700 ease-out group-hover:scale-105"
                      >
                        <svg
                          viewBox="0 0 400 300"
                          className="h-full w-full"
                          fill="none"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="champagneRibbon" x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor="#DEC49D" stopOpacity="0.95" />
                              <stop offset="50%" stopColor="#C6A477" stopOpacity="0.7" />
                              <stop offset="100%" stopColor="#18271F" stopOpacity="0.1" />
                            </linearGradient>
                            <linearGradient id="silkHighlight" x1="0" y1="1" x2="1" y2="0">
                              <stop offset="0%" stopColor="#C6A477" stopOpacity="0.15" />
                              <stop offset="55%" stopColor="#DEC49D" stopOpacity="0.65" />
                              <stop offset="100%" stopColor="#F2EDE4" stopOpacity="0.85" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M-20 260 C 80 190, 120 80, 220 110 C 310 135, 340 50, 430 20"
                            stroke="url(#champagneRibbon)"
                            strokeWidth="26"
                            strokeLinecap="round"
                            opacity="0.35"
                          />
                          <path
                            d="M-10 280 C 95 210, 135 95, 235 125 C 325 150, 355 70, 435 45"
                            stroke="url(#silkHighlight)"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M10 305 C 120 230, 165 115, 260 148 C 340 175, 375 95, 440 72"
                            stroke="#C6A477"
                            strokeWidth="1.5"
                            strokeOpacity="0.55"
                          />
                          <path
                            d="M-30 230 C 70 165, 110 60, 205 90 C 295 118, 330 30, 420 5"
                            stroke="#F2EDE4"
                            strokeWidth="1"
                            strokeOpacity="0.35"
                          />
                          <circle cx="290" cy="112" r="38" stroke="#C6A477" strokeOpacity="0.28" strokeWidth="1" />
                          <circle cx="290" cy="112" r="56" stroke="#C6A477" strokeOpacity="0.14" strokeWidth="0.75" />
                        </svg>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                          <span className="text-[11px] font-medium tracking-[0.24em] text-[#C6A477] uppercase">
                            Hand-Painted Artistry
                          </span>
                          <span className="mt-1.5 font-serif text-2xl tracking-[0.06em] text-[#F2EDE4]">
                            Balayage &amp; Babylights
                          </span>
                        </div>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-t ${service.tonalOverlay}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-[#C6A477]/25 transition-colors duration-300 group-hover:border-[#C6A477]/65"
                    />
                    <span className="absolute bottom-4 left-5 font-serif text-lg tracking-[0.14em] text-[#C6A477] tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#29251F]/65 uppercase">
                        <span>{service.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{service.duration}</span>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#18271F]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#29251F]/75">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#29251F]/10 pt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#18271F] tabular-nums">
                          {service.samplePrice}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold tracking-[0.14em] text-[#18271F] underline decoration-[#C6A477] underline-offset-4 transition-colors hover:text-[#C6A477] whitespace-nowrap shrink-0"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <a
                          href={buildDirectWhatsAppUrl(
                            `I would like to book the ${service.title} service.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 bg-[#18271F] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#F2EDE4] transition-colors duration-200 hover:bg-[#C6A477] hover:text-[#18271F] whitespace-nowrap"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>BOOK NOW</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </EditorialReveal>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111C16]/80 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#C6A477]/45 bg-[#F2EDE4] text-[#29251F] shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden bg-[#18271F] sm:h-64">
                {selectedService.image ? (
                  <LuxuryImage
                    src={selectedService.image}
                    alt={selectedService.title}
                    className={`h-full w-full object-cover ${selectedService.imageFocus}`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111C16] via-[#18271F] to-[#24372C]">
                    <span className="text-xs tracking-[0.26em] text-[#C6A477]/80 uppercase">
                      {selectedService.editorialEyebrow ?? 'Champagne & Caramel Hand-Painted Toning'}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#18271F]/90 via-[#18271F]/30 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[#C6A477]/50 bg-[#18271F]/80 text-[#F2EDE4] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-[#F2EDE4]">
                  <p className="text-xs tracking-[0.18em] text-[#C6A477] uppercase">
                    {selectedService.number} · {selectedService.category}
                  </p>
                  <h3 id="service-modal-title" className="mt-1 font-serif text-3xl font-medium">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-6 border-b border-[#29251F]/10 pb-4 text-sm">
                  <div>
                    <span className="block text-xs tracking-[0.14em] text-[#29251F]/60 uppercase">
                      Indicative Pricing
                    </span>
                    <span className="font-semibold text-[#18271F] tabular-nums">
                      {selectedService.samplePrice}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
                    <div>
                      <span className="block text-xs tracking-[0.14em] text-[#29251F]/60 uppercase">
                        Estimated Duration
                      </span>
                      <span className="font-semibold text-[#18271F] tabular-nums">
                        {selectedService.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#29251F]/85 sm:text-base">
                  {selectedService.fullDescription}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-[#18271F] uppercase">
                    Ritual Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedService.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#29251F]/85">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-[#29251F]/10 pt-6 sm:flex-row">
                  <a
                    href={buildDirectWhatsAppUrl(
                      `I would like to book the ${selectedService.title} service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#18271F] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F2EDE4] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>BOOK VIA WHATSAPP</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleChooseForForm(selectedService.title)}
                    className="inline-flex min-h-[46px] items-center justify-center border border-[#18271F] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#18271F] transition-colors hover:bg-[#18271F] hover:text-[#F2EDE4]"
                  >
                    SELECT IN BOOKING FORM
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
