import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { FAQ_ITEMS, SAMPLE_TESTIMONIALS } from '../data/salonData';
import { EditorialReveal, GoldLineSweep, LUXURY_EASE } from './LuxuryMotion';

export function TestimonialsAndFaqSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const currentReview = SAMPLE_TESTIMONIALS[activeTestimonial];

  const handlePrevReview = () => {
    setActiveTestimonial((prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  };

  const handleNextReview = () => {
    setActiveTestimonial((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section className="relative border-t border-[#29251F]/10 bg-[#EDE6DA] py-20 text-[#29251F] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* SECTION K — SAMPLE TESTIMONIALS SLIDER */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#29251F]/12 pb-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
                Guest Impressions
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] text-[#18271F] sm:text-4xl">
                Reflected calm &amp; attentive service.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#29251F]/65">
                Illustrative sample guest notes below — replace with verified client feedback as
                reviews are collected.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevReview}
                  aria-label="Previous sample review"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#18271F]/25 text-[#18271F] transition-colors hover:border-[#C6A477] hover:bg-[#18271F] hover:text-[#F2EDE4]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextReview}
                  aria-label="Next sample review"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#18271F]/25 text-[#18271F] transition-colors hover:border-[#C6A477] hover:bg-[#18271F] hover:text-[#F2EDE4]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="ml-2 text-xs tracking-[0.16em] text-[#29251F]/65 tabular-nums">
                  0{activeTestimonial + 1} / 0{SAMPLE_TESTIMONIALS.length}
                </span>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative min-h-[230px] border border-[#29251F]/12 bg-[#F2EDE4] p-7 sm:p-10">
              <Quote className="h-7 w-7 text-[#C6A477]/70" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="mt-4"
                >
                  <p className="text-xs font-medium tracking-[0.18em] text-[#18271F]/60 uppercase">
                    {currentReview.label} · {currentReview.ritual}
                  </p>
                  <blockquote className="mt-3 font-serif text-2xl leading-[1.4] text-[#18271F] sm:text-[26px]">
                    “{currentReview.quote}”
                  </blockquote>
                  <p className="mt-5 text-sm font-semibold text-[#18271F]">
                    — {currentReview.author}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* SECTION L — FAQ ACCORDION */}
        <div className="pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <EditorialReveal>
                <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
                  Frequently Asked Questions
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] text-[#18271F] sm:text-4xl">
                  Everything to know before your visit.
                </h2>
                <GoldLineSweep className="my-6 w-20" />
                <p className="text-sm leading-relaxed text-[#29251F]/75">
                  Have a specific hair history question? Message our salon specialists directly on
                  WhatsApp for tailored guidance.
                </p>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#29251F]/12 border-y border-[#29251F]/12">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18271F]"
                      >
                        <span className="font-serif text-xl font-medium text-[#18271F] sm:text-2xl">
                          {item.question}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-transform duration-300 ${
                            isOpen
                              ? 'rotate-180 border-[#18271F] bg-[#18271F] text-[#F2EDE4]'
                              : 'border-[#29251F]/20 text-[#18271F]'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: LUXURY_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-8 text-sm leading-relaxed text-[#29251F]/80 sm:text-[15px]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
