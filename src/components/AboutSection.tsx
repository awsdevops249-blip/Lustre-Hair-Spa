import { GENERATED_ASSETS, SALON_CONTACT } from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { EditorialReveal, GoldLineSweep, ParallaxMedia } from './LuxuryMotion';

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Our Philosophy',
    description:
      'True radiance begins with unhurried care. Rather than masking hair fatigue with quick fixes, we treat the scalp and hair fibre as a living canvas that thrives under balanced moisture, gentle chemistry, and calm ritual.',
  },
  {
    index: '02',
    title: 'Personalized Care',
    description:
      'No two hair textures respond identically. Before every ritual, our specialists assess elasticity, cuticle porosity, and scalp balance so each blend, timing, and finish is calibrated solely for you.',
  },
  {
    index: '03',
    title: 'Premium Salon Experience',
    description:
      'Designed in deep emerald, warm ivory marble, and brushed champagne accents, our suites replace noisy salon rush with quiet hospitality, warm aromatics, and attentive one-on-one service.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F2EDE4] py-20 text-[#29251F] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Salon Photography */}
          <div className="lg:col-span-6">
            <EditorialReveal className="h-full">
              <div className="relative h-full min-h-[380px] overflow-hidden border border-[#29251F]/10 bg-[#18271F] sm:min-h-[480px]">
                <ParallaxMedia className="h-full w-full" offset={22}>
                  <LuxuryImage
                    src={GENERATED_ASSETS.salonInterior}
                    alt="LUSTRE HAIR SPA interior featuring emerald green paneling, ivory marble reception, and gold-framed styling mirrors"
                    className="h-full w-full object-cover"
                  />
                </ParallaxMedia>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-[#C6A477]/35"
                />
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Brand Story */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <EditorialReveal>
                <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
                  About LUSTRE HAIR SPA
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[0.02em] text-[#18271F] sm:text-4xl lg:text-5xl">
                  A quiet sanctuary dedicated to enduring hair vitality.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#29251F]/80">
                  {SALON_CONTACT.supportingTagline} Every detail inside LUSTRE HAIR SPA is crafted
                  for guests who value unhurried craftsmanship, serene surroundings, and luminous,
                  healthy hair that looks effortless long after leaving the chair.
                </p>
              </EditorialReveal>

              <GoldLineSweep className="my-8" delay={0.15} />

              <div className="space-y-7">
                {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                  <EditorialReveal key={pillar.index} delay={0.1 * (idx + 1)}>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-4">
                      <div className="sm:col-span-2">
                        <span className="font-serif text-xl font-medium text-[#C6A477] tabular-nums">
                          {pillar.index}.
                        </span>
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="font-serif text-2xl font-medium text-[#18271F]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#29251F]/75 sm:text-[15px]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </EditorialReveal>
                ))}
              </div>
            </div>

            <EditorialReveal delay={0.35} className="mt-10 pt-6 border-t border-[#29251F]/10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs tracking-[0.16em] text-[#29251F]/70 uppercase">
                  Private Suites · Personalized Consultations
                </p>
                <a
                  href="#booking"
                  className="text-xs font-semibold tracking-[0.16em] text-[#18271F] underline decoration-[#C6A477] underline-offset-8 transition-colors hover:text-[#C6A477]"
                >
                  RESERVE YOUR VISIT
                </a>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
