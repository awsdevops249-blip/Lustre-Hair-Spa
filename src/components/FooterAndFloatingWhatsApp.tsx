import { Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  SALON_CONTACT,
  SIGNATURE_SERVICES,
  buildDirectWhatsAppUrl,
} from '../data/salonData';

export function FooterAndFloatingWhatsApp() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-[#C6A477]/20 bg-[#111C16] text-[#D8C8B3]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Identity */}
            <div className="lg:col-span-4">
              <a
                href="#home"
                className="font-serif text-2xl font-medium tracking-[0.2em] text-[#F2EDE4]"
              >
                {SALON_CONTACT.brandName}
              </a>
              <p className="mt-2 text-xs tracking-[0.18em] text-[#C6A477] uppercase">
                {SALON_CONTACT.supportingTagline}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8C8B3]/80">
                An ultra-luxury sanctuary dedicated to restorative hair spa rituals, personalized
                colour artistry, and tranquil hospitality.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#C6A477] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#home" className="transition-colors hover:text-[#F2EDE4]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-[#F2EDE4]">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#F2EDE4]">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#hair-spa" className="transition-colors hover:text-[#F2EDE4]">
                    Hair Spa
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="transition-colors hover:text-[#F2EDE4]">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#packages" className="transition-colors hover:text-[#F2EDE4]">
                    Packages
                  </a>
                </li>
                <li>
                  <a href="#booking" className="transition-colors hover:text-[#F2EDE4]">
                    Book Appointment
                  </a>
                </li>
              </ul>
            </div>

            {/* Signature Services */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#C6A477] uppercase">
                Signature Rituals
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SIGNATURE_SERVICES.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <a href="#services" className="transition-colors hover:text-[#F2EDE4]">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#C6A477] uppercase">
                Concierge
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={SALON_CONTACT.telHref}
                  className="flex items-center gap-2.5 text-[#F2EDE4] transition-colors hover:text-[#C6A477]"
                >
                  <Phone className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
                  <span className="tabular-nums">{SALON_CONTACT.displayPhone}</span>
                </a>
                <a
                  href={buildDirectWhatsAppUrl('Hello LUSTRE HAIR SPA, I have an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#F2EDE4] transition-colors hover:text-[#C6A477]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>

                <div className="flex items-center gap-4 pt-3">
                  <a
                    href={SALON_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-[#D8C8B3] uppercase hover:text-[#C6A477]"
                  >
                    <Instagram className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={SALON_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.14em] text-[#D8C8B3] uppercase hover:text-[#C6A477]"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#C6A477]/15 pt-8 text-xs text-[#D8C8B3]/70 sm:flex-row sm:items-center">
            <p>
              © {currentYear} {SALON_CONTACT.brandName}. All rights reserved.
            </p>
            <p className="tracking-[0.12em]">
              Official Contact &amp; WhatsApp:{' '}
              <a href={SALON_CONTACT.telHref} className="text-[#C6A477] tabular-nums">
                {SALON_CONTACT.displayPhone}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button (Compact to stay well under 15% mobile sticky cap) */}
      <a
        href={buildDirectWhatsAppUrl('Hello LUSTRE HAIR SPA! I would like to book an appointment.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with LUSTRE HAIR SPA"
        className="group fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2.5 border border-[#C6A477] bg-[#18271F] px-4 text-xs font-semibold tracking-[0.14em] text-[#F2EDE4] shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#C6A477] hover:text-[#18271F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
      >
        <MessageCircle className="h-4 w-4 text-[#C6A477] group-hover:text-[#18271F]" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WHATSAPP</span>
      </a>
    </>
  );
}
