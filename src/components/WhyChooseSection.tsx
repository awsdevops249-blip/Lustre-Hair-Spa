import {
  Droplets,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wand2,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/salonData';
import { EditorialReveal, GoldLineSweep } from './LuxuryMotion';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  consultation: UserCheck,
  'professional-care': Wand2,
  'product-selection': Droplets,
  'hygienic-environment': ShieldCheck,
  'relaxing-experience': Sparkles,
  'personalized-styling': HeartHandshake,
};

export function WhyChooseSection() {
  return (
    <section className="relative border-t border-[#29251F]/10 bg-[#EDE6DA] py-20 text-[#29251F] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
              Why Choose LUSTRE
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#18271F] sm:text-4xl lg:text-5xl">
              Precision standards in every ritual we perform.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#29251F]/75">
              Every visit balances thoughtful diagnosis, serene hospitality, and disciplined
              hygiene protocols.
            </p>
          </EditorialReveal>
        </div>

        <GoldLineSweep className="my-10" />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_PILLARS.map((item, idx) => {
            const Icon = ICON_MAP[item.id] ?? Sparkles;
            return (
              <EditorialReveal key={item.id} delay={(idx % 3) * 0.08}>
                <div className="group border border-[#29251F]/10 bg-[#F2EDE4] p-7 transition-colors duration-300 hover:border-[#C6A477]">
                  <div className="flex h-11 w-11 items-center justify-center border border-[#C6A477]/50 bg-[#18271F] text-[#C6A477] transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#18271F]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#29251F]/75">
                    {item.description}
                  </p>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
