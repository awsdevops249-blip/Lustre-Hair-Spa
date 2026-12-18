import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { SALON_CONTACT } from '../data/salonData';
import { LUXURY_EASE } from './LuxuryMotion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Hair Spa', href: '#hair-spa' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#18271F]/95 backdrop-blur-md border-b border-[#C6A477]/25 shadow-sm'
            : 'bg-gradient-to-b from-[#111C16]/85 via-[#111C16]/45 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-4 sm:px-8 lg:px-10">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            className="font-serif text-xl sm:text-2xl font-medium tracking-[0.2em] text-[#F2EDE4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
          >
            LUSTRE HAIR SPA
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[13px] font-medium tracking-[0.12em] text-[#F2EDE4]/90 transition-colors duration-200 hover:text-[#C6A477] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#C6A477] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop + mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#booking"
              className="hidden sm:inline-flex items-center justify-center border border-[#C6A477] bg-[#C6A477] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#18271F] transition-colors duration-200 hover:bg-[#DEC49D] hover:border-[#DEC49D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EDE4]"
            >
              BOOK APPOINTMENT
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#C6A477]/45 text-[#F2EDE4] transition-colors hover:border-[#C6A477] hover:text-[#C6A477] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#18271F] px-6 py-6 text-[#F2EDE4] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#C6A477]/20 pb-4">
              <span className="font-serif text-xl tracking-[0.2em] text-[#F2EDE4] whitespace-nowrap">
                LUSTRE HAIR SPA
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#C6A477]/45 text-[#F2EDE4] hover:border-[#C6A477] hover:text-[#C6A477]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto flex flex-col gap-4 py-6">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: LUXURY_EASE }}
                  className="flex items-baseline justify-between border-b border-[#C6A477]/15 pb-3 font-serif text-2xl tracking-[0.06em] text-[#F2EDE4] hover:text-[#C6A477]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.16em] text-[#C6A477]/80 tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#C6A477]/20 pt-5">
              <a
                href="#booking"
                onClick={handleLinkClick}
                className="flex h-12 w-full items-center justify-center bg-[#C6A477] px-6 text-xs font-semibold tracking-[0.16em] text-[#18271F] hover:bg-[#DEC49D]"
              >
                BOOK APPOINTMENT
              </a>
              <div className="flex items-center justify-between text-xs text-[#D8C8B3]">
                <a
                  href={SALON_CONTACT.telHref}
                  className="inline-flex items-center gap-2 py-2 hover:text-[#C6A477]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C6A477]" />
                  <span className="tabular-nums">{SALON_CONTACT.displayPhone}</span>
                </a>
                <a
                  href={SALON_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 text-[#C6A477] underline underline-offset-4"
                >
                  WhatsApp Concierge
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
