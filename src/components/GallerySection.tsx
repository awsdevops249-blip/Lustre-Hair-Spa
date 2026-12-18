import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { EditorialReveal, GoldLineSweep, LUXURY_EASE } from './LuxuryMotion';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#F2EDE4] py-20 text-[#29251F] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
              Editorial Gallery
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#18271F] sm:text-4xl lg:text-5xl">
              Atmosphere, artistry &amp; luminous hair finishes.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#29251F]/75">
              Select any frame to inspect our salon suites, spa rituals, styling craft, and
              home-care collection in full-screen view.
            </p>
          </EditorialReveal>
        </div>

        <GoldLineSweep className="my-10" />

        {/* Editorial Masonry Grid */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <EditorialReveal key={item.id} delay={(idx % 3) * 0.07} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="group relative block w-full overflow-hidden border border-[#29251F]/12 bg-[#18271F] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <LuxuryImage
                    src={item.image}
                    alt={`${item.category} — ${item.title}`}
                    className={`h-full w-full object-cover ${item.imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111C16]/85 via-[#111C16]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-[#C6A477]/50 bg-[#18271F]/75 text-[#C6A477] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-5 left-5 right-5 text-[#F2EDE4]">
                    <p className="text-[11px] font-medium tracking-[0.18em] text-[#C6A477] uppercase">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium">{item.title}</h3>
                  </div>
                </div>
              </button>
            </EditorialReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery preview: ${activeItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111C16]/92 p-4 backdrop-blur-md sm:p-8"
            onClick={closeLightbox}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col border border-[#C6A477]/35 bg-[#18271F] text-[#F2EDE4] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#C6A477]/20 px-5 py-3.5">
                <div className="flex items-center gap-3 text-xs tracking-[0.16em] text-[#C6A477] uppercase">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {String(lightboxIndex + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A477]/40 text-[#F2EDE4] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] max-h-[65vh] w-full overflow-hidden bg-[#111C16]">
                <LuxuryImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  className={`h-full w-full object-cover ${activeItem.imagePosition}`}
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous gallery image"
                  className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C6A477]/50 bg-[#18271F]/80 text-[#F2EDE4] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery image"
                  className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C6A477]/50 bg-[#18271F]/80 text-[#F2EDE4] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="px-6 py-5">
                <h3 className="font-serif text-2xl font-medium text-[#F2EDE4]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#D8C8B3]">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
