import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import {
  GENERATED_ASSETS,
  SALON_CONTACT,
  buildDirectWhatsAppUrl,
} from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { LUXURY_EASE } from './LuxuryMotion';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#18271F] text-[#F2EDE4]"
    >
      {/* Background Photography with Slow Cinematic Zoom & Scroll Parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          initial={prefersReduced ? false : { scale: 1.09, opacity: 0.45 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.8, ease: LUXURY_EASE }}
          className="h-full w-full"
        >
          <LuxuryImage
            src={GENERATED_ASSETS.heroModel}
            alt="Elegant Indian woman with exceptionally long, glossy dark hair in warm champagne studio light"
            loading="eager"
            className="h-full w-full object-cover object-[58%_22%] sm:object-[62%_20%]"
          />
        </motion.div>

        {/* Measured directional contrast scrims for WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111C16]/90 via-[#18271F]/60 to-[#18271F]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111C16]/90 via-transparent to-[#111C16]/55"
        />
      </motion.div>

      {/* Subtle architectural champagne corner hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 z-10 hidden border border-[#C6A477]/20 md:block lg:inset-10"
      />

      {/* Floating subtle champagne accent line */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-14 top-32 z-10 hidden h-28 w-px bg-gradient-to-b from-transparent via-[#C6A477]/60 to-transparent lg:block"
      />

      {/* Hero Editorial Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-20 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-14 lg:pb-24"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
            className="mb-4 text-xs font-medium tracking-[0.26em] text-[#C6A477] uppercase"
          >
            {SALON_CONTACT.supportingTagline}
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: LUXURY_EASE }}
            className="font-serif text-[clamp(2.4rem,4.8vw,4.35rem)] font-medium leading-[1.06] tracking-[0.03em] text-[#F2EDE4]"
          >
            {SALON_CONTACT.tagline}
          </motion.h1>

          <motion.div
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.45, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="my-6 h-px w-24 bg-[#C6A477]"
            aria-hidden="true"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: LUXURY_EASE }}
            className="max-w-xl text-base leading-relaxed text-[#F2EDE4]/90 sm:text-lg"
          >
            Experience a world of luxurious hair care, exclusive spa rituals and exceptional beauty.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.65, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#booking"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#C6A477] bg-[#C6A477] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#18271F] transition-colors duration-200 hover:bg-[#DEC49D] hover:border-[#DEC49D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EDE4]"
            >
              BOOK APPOINTMENT
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#F2EDE4]/45 bg-[#18271F]/40 px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#F2EDE4] backdrop-blur-sm transition-colors duration-200 hover:border-[#C6A477] hover:text-[#C6A477] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
            >
              <span>EXPLORE SERVICES</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={buildDirectWhatsAppUrl('I would like to enquire about an appointment at LUSTRE HAIR SPA.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 px-2 py-2 text-xs font-medium tracking-[0.14em] text-[#D8C8B3] transition-colors hover:text-[#C6A477] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
              <span>WhatsApp Concierge</span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
