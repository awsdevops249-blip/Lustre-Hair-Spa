import { Check, MessageCircle } from 'lucide-react';
import { MEMBERSHIP_PACKAGES, buildDirectWhatsAppUrl } from '../data/salonData';
import { EditorialReveal, GoldLineSweep, TiltCard } from './LuxuryMotion';

export function PackagesSection() {
  return (
    <section
      id="packages"
      className="relative bg-[#F2EDE4] py-20 text-[#29251F] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
              Curated Ritual Packages
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#18271F] sm:text-4xl lg:text-5xl">
              Complete multi-step programmes for sustained hair lustre.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#29251F]/75">
              Editable sample package pricing shown below. Connect with our desk on WhatsApp to
              customize your ritual sequence.
            </p>
          </EditorialReveal>
        </div>

        <GoldLineSweep className="my-10" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {MEMBERSHIP_PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <EditorialReveal key={pkg.id} delay={idx * 0.08}>
                <TiltCard className="h-full">
                  <div
                    className={`flex h-full flex-col justify-between border p-8 transition-colors duration-300 ${
                      isFeatured
                        ? 'border-[#C6A477] bg-[#18271F] text-[#F2EDE4]'
                        : 'border-[#29251F]/15 bg-[#FAF7F2] text-[#29251F] hover:border-[#C6A477]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs tracking-[0.16em] uppercase">
                        <span className={isFeatured ? 'text-[#C6A477]' : 'text-[#18271F]/70'}>
                          {isFeatured ? 'Signature Selection' : 'Curated Ritual'}
                        </span>
                        <span
                          className={`tabular-nums ${
                            isFeatured ? 'text-[#D8C8B3]' : 'text-[#29251F]/65'
                          }`}
                        >
                          {pkg.duration}
                        </span>
                      </div>

                      <h3
                        className={`mt-4 font-serif text-3xl font-medium tracking-[0.04em] ${
                          isFeatured ? 'text-[#F2EDE4]' : 'text-[#18271F]'
                        }`}
                      >
                        {pkg.name}
                      </h3>

                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isFeatured ? 'text-[#D8C8B3]' : 'text-[#29251F]/75'
                        }`}
                      >
                        {pkg.subtitle}
                      </p>

                      <div
                        className={`my-6 border-y py-5 ${
                          isFeatured ? 'border-[#C6A477]/25' : 'border-[#29251F]/10'
                        }`}
                      >
                        <span
                          className={`font-serif text-3xl font-medium tabular-nums ${
                            isFeatured ? 'text-[#C6A477]' : 'text-[#18271F]'
                          }`}
                        >
                          {pkg.samplePrice}
                        </span>
                        <span
                          className={`ml-2 text-xs ${
                            isFeatured ? 'text-[#D8C8B3]/80' : 'text-[#29251F]/60'
                          }`}
                        >
                          / single session (editable)
                        </span>
                      </div>

                      <ul className="space-y-3.5">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-3 text-sm">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A477]"
                              aria-hidden="true"
                            />
                            <span className={isFeatured ? 'text-[#F2EDE4]/90' : 'text-[#29251F]/85'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <a
                        href={buildDirectWhatsAppUrl(
                          `I would like to enquire about the ${pkg.name} package.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.16em] transition-colors ${
                          isFeatured
                            ? 'bg-[#C6A477] text-[#18271F] hover:bg-[#DEC49D]'
                            : 'bg-[#18271F] text-[#F2EDE4] hover:bg-[#C6A477] hover:text-[#18271F]'
                        }`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>ENQUIRE ON WHATSAPP</span>
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
