import { GENERATED_ASSETS, SPA_EXPERIENCE_PILLARS, buildDirectWhatsAppUrl } from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { EditorialReveal, GoldLineSweep, ParallaxMedia } from './LuxuryMotion';

export function HairSpaExperienceSection() {
  return (
    <section
      id="hair-spa"
      className="relative overflow-hidden bg-[#18271F] py-20 text-[#F2EDE4] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Intro */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <EditorialReveal className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.24em] text-[#C6A477] uppercase">
              The Luxury Hair Spa Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#F2EDE4] sm:text-4xl lg:text-5xl">
              Unhurried scalp therapy, warm botanical masks &amp; quiet serenity.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#D8C8B3] sm:text-base">
              Step away from city pace into low-lit emerald wash suites featuring ergonomic
              reclining basins, warm aromatic oils, and restorative hydro-mist rituals.
            </p>
          </EditorialReveal>
        </div>

        {/* Full-Width Cinematic Spa Showcase */}
        <EditorialReveal delay={0.15} className="mt-12">
          <div className="relative aspect-[16/9] max-h-[580px] w-full overflow-hidden border border-[#C6A477]/30 bg-[#111C16]">
            <ParallaxMedia className="h-full w-full" offset={24}>
              <LuxuryImage
                src={GENERATED_ASSETS.hairSpaRitual}
                alt="Guest receiving a relaxing scalp massage at the LUSTRE HAIR SPA wash station"
                className="h-full w-full object-cover object-[50%_35%]"
              />
            </ParallaxMedia>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#111C16]/85 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#C6A477] uppercase">
                  Wash Suite &amp; Treatment Lounge
                </p>
                <p className="mt-1 font-serif text-2xl text-[#F2EDE4] sm:text-3xl">
                  Designed for complete physical and sensory restoration.
                </p>
              </div>
              <a
                href={buildDirectWhatsAppUrl('I would like to experience the Luxury Hair Spa ritual.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center border border-[#C6A477] bg-[#18271F]/80 px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#C6A477] backdrop-blur-sm transition-colors hover:bg-[#C6A477] hover:text-[#18271F] whitespace-nowrap shrink-0"
              >
                RESERVE SPA SUITE
              </a>
            </div>
          </div>
        </EditorialReveal>

        <GoldLineSweep className="my-12" />

        {/* 4 Ritual Stages */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SPA_EXPERIENCE_PILLARS.map((pillar, idx) => (
            <EditorialReveal key={pillar.step} delay={idx * 0.08}>
              <div className="border-t border-[#C6A477]/35 pt-5">
                <span className="font-serif text-2xl text-[#C6A477] tabular-nums">
                  {pillar.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#F2EDE4]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D8C8B3]/90">
                  {pillar.detail}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
