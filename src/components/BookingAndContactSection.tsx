import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  AppointmentFormData,
  SALON_CONTACT,
  SIGNATURE_SERVICES,
  buildAppointmentWhatsAppUrl,
  buildDirectWhatsAppUrl,
} from '../data/salonData';
import { EditorialReveal, GoldLineSweep } from './LuxuryMotion';

interface BookingAndContactSectionProps {
  preselectedService?: string;
}

const TIME_SLOTS = [
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM',
];

const SERVICE_OPTIONS = [
  ...SIGNATURE_SERVICES.map((s) => s.title),
  'Essential Glow Package',
  'Signature Luxury Package',
  'Royal Hair Ritual Package',
];

export function BookingAndContactSection({
  preselectedService,
}: BookingAndContactSectionProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    customerName: '',
    mobileNumber: '',
    selectedService: SIGNATURE_SERVICES[0].title,
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    additionalNotes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormData, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, selectedService: preselectedService }));
    }
  }, [preselectedService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof AppointmentFormData, string>> = {};

    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }

    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10 to 15 digit mobile number.';
    }

    if (!formData.selectedService) {
      nextErrors.selectedService = 'Please select a service.';
    }

    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }

    if (!formData.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const whatsappUrl = buildAppointmentWhatsAppUrl(formData);
    setSubmittedUrl(whatsappUrl);

    // Safe navigation trigger compatible with desktop & Android without popup-blocked window.open()
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleChange = (
    field: keyof AppointmentFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  return (
    <section
      id="booking"
      className="relative bg-[#18271F] py-20 text-[#F2EDE4] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* SECTION M — APPOINTMENT BOOKING FORM */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-[0.24em] text-[#C6A477] uppercase">
                Appointment Concierge
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#F2EDE4] sm:text-4xl lg:text-5xl">
                Reserve your private hair ritual.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D8C8B3]">
                Complete your preferred appointment details below. Submitting opens WhatsApp with
                your request prefilled directly for our reception desk on{' '}
                <span className="font-semibold text-[#F2EDE4] tabular-nums">
                  {SALON_CONTACT.displayPhone}
                </span>
                .
              </p>
            </EditorialReveal>

            <GoldLineSweep className="my-8" />

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D8C8B3] uppercase"
                  >
                    Customer Name <span className="text-[#C6A477]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => handleChange('customerName', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full border border-[#C6A477]/35 bg-[#111C16]/75 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#D8C8B3]/40 focus:border-[#C6A477] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DEC49D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.customerName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D8C8B3] uppercase"
                  >
                    Mobile Number <span className="text-[#C6A477]">*</span>
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    required
                    value={formData.mobileNumber}
                    onChange={(e) => handleChange('mobileNumber', e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full border border-[#C6A477]/35 bg-[#111C16]/75 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#D8C8B3]/40 tabular-nums focus:border-[#C6A477] focus:outline-none"
                  />
                  {errors.mobileNumber && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DEC49D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobileNumber}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Select Service */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D8C8B3] uppercase"
                >
                  Select Service <span className="text-[#C6A477]">*</span>
                </label>
                <select
                  id="booking-service"
                  required
                  value={formData.selectedService}
                  onChange={(e) => handleChange('selectedService', e.target.value)}
                  className="w-full border border-[#C6A477]/35 bg-[#111C16] px-4 py-3 text-sm text-[#F2EDE4] focus:border-[#C6A477] focus:outline-none"
                >
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.selectedService && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DEC49D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.selectedService}</span>
                  </p>
                )}
              </div>

              {/* Preferred Date & Time */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2 flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#D8C8B3] uppercase"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#C6A477]" aria-hidden="true" />
                    <span>
                      Preferred Date <span className="text-[#C6A477]">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    required
                    value={formData.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    className="w-full border border-[#C6A477]/35 bg-[#111C16]/75 px-4 py-3 text-sm text-[#F2EDE4] tabular-nums focus:border-[#C6A477] focus:outline-none"
                  />
                  {errors.preferredDate && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DEC49D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-2 flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#D8C8B3] uppercase"
                  >
                    <Clock className="h-3.5 w-3.5 text-[#C6A477]" aria-hidden="true" />
                    <span>
                      Preferred Time <span className="text-[#C6A477]">*</span>
                    </span>
                  </label>
                  <select
                    id="booking-time"
                    required
                    value={formData.preferredTime}
                    onChange={(e) => handleChange('preferredTime', e.target.value)}
                    className="w-full border border-[#C6A477]/35 bg-[#111C16] px-4 py-3 text-sm text-[#F2EDE4] tabular-nums focus:border-[#C6A477] focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#DEC49D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredTime}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D8C8B3] uppercase"
                >
                  Additional Notes
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={formData.additionalNotes}
                  onChange={(e) => handleChange('additionalNotes', e.target.value)}
                  placeholder="Share hair history, preferred stylist notes, or any scalp sensitivity..."
                  className="w-full border border-[#C6A477]/35 bg-[#111C16]/75 px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#D8C8B3]/40 focus:border-[#C6A477] focus:outline-none"
                />
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#C6A477] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#18271F] transition-colors hover:bg-[#DEC49D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2EDE4]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>CONFIRM REQUEST VIA WHATSAPP</span>
                </button>
                <p className="text-xs leading-relaxed text-[#D8C8B3]/80">
                  Please note: Appointment confirmation depends on the salon&apos;s reply on
                  WhatsApp confirming slot availability.
                </p>
              </div>

              {/* Safe Navigation Fallback & Confirmation Banner */}
              {submittedUrl && (
                <div
                  role="status"
                  className="border border-[#C6A477] bg-[#111C16] p-5 text-sm text-[#F2EDE4]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A477]" aria-hidden="true" />
                    <div>
                      <p className="font-serif text-xl text-[#C6A477]">
                        WhatsApp Appointment Request Prepared
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8C8B3]">
                        If WhatsApp did not open automatically on your device, tap the link below to
                        send your prefilled appointment message. Confirmation depends on the
                        salon&apos;s reply.
                      </p>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[40px] items-center gap-2 border border-[#C6A477] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#C6A477] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                      >
                        <span>OPEN WHATSAPP MESSAGE</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* SECTION N — CONTACT & SALON CONCIERGE */}
          <div id="contact" className="lg:col-span-5">
            <EditorialReveal delay={0.12} className="flex h-full flex-col justify-between border border-[#C6A477]/25 bg-[#111C16]/75 p-7 sm:p-9">
              <div>
                <p className="text-xs font-medium tracking-[0.24em] text-[#C6A477] uppercase">
                  Direct Contact
                </p>
                <h3 className="mt-3 font-serif text-3xl font-medium text-[#F2EDE4]">
                  {SALON_CONTACT.brandName}
                </h3>

                <div className="mt-6 space-y-5 border-t border-[#C6A477]/20 pt-6 text-sm">
                  {/* Phone & WhatsApp */}
                  <div>
                    <p className="text-xs tracking-[0.16em] text-[#D8C8B3]/70 uppercase">
                      Official Concierge &amp; WhatsApp
                    </p>
                    <p className="mt-1 font-serif text-2xl text-[#F2EDE4] tabular-nums">
                      {SALON_CONTACT.displayPhone}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={SALON_CONTACT.telHref}
                        className="inline-flex min-h-[42px] items-center gap-2 border border-[#C6A477]/45 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#F2EDE4] transition-colors hover:border-[#C6A477] hover:text-[#C6A477]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#C6A477]" aria-hidden="true" />
                        <span>CALL NOW</span>
                      </a>
                      <a
                        href={buildDirectWhatsAppUrl('Hello! I would like to connect with LUSTRE HAIR SPA.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 bg-[#C6A477] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#18271F] transition-colors hover:bg-[#DEC49D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WHATSAPP US</span>
                      </a>
                    </div>
                  </div>

                  {/* Editable Salon Address */}
                  <div className="border-t border-[#C6A477]/15 pt-5">
                    <p className="flex items-center gap-2 text-xs tracking-[0.16em] text-[#D8C8B3]/70 uppercase">
                      <MapPin className="h-3.5 w-3.5 text-[#C6A477]" aria-hidden="true" />
                      <span>Salon Address (Editable)</span>
                    </p>
                    <p className="mt-2 leading-relaxed text-[#F2EDE4]">
                      {SALON_CONTACT.addressLine1}
                      <br />
                      {SALON_CONTACT.addressLine2}
                    </p>
                  </div>

                  {/* Editable Opening Hours */}
                  <div className="border-t border-[#C6A477]/15 pt-5">
                    <p className="text-xs tracking-[0.16em] text-[#D8C8B3]/70 uppercase">
                      Opening Hours (Editable)
                    </p>
                    <dl className="mt-2.5 space-y-2 text-xs sm:text-sm">
                      {SALON_CONTACT.openingHours.map((row) => (
                        <div key={row.days} className="flex justify-between gap-4">
                          <dt className="text-[#D8C8B3]">{row.days}</dt>
                          <dd className="text-right text-[#F2EDE4] tabular-nums">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Google Maps Integration Placeholder */}
                  <div className="border-t border-[#C6A477]/15 pt-5">
                    <div className="flex flex-col items-start justify-between gap-3 border border-dashed border-[#C6A477]/40 bg-[#18271F]/60 p-4">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.16em] text-[#C6A477] uppercase">
                          Google Maps Embed Placeholder
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#D8C8B3]/85">
                          Insert your verified Google Maps iframe or place coordinates in{' '}
                          <code className="text-[#F2EDE4]">salonData.ts</code> once your salon pin
                          is finalized.
                        </p>
                      </div>
                      <a
                        href={buildDirectWhatsAppUrl('Please share the Google Maps location pin for LUSTRE HAIR SPA.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#C6A477] underline underline-offset-4 hover:text-[#DEC49D]"
                      >
                        Request Location Pin on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex items-center justify-between border-t border-[#C6A477]/20 pt-5 text-xs">
                <span className="tracking-[0.16em] text-[#D8C8B3]/70 uppercase">Connect</span>
                <div className="flex items-center gap-4">
                  <a
                    href={SALON_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F2EDE4] transition-colors hover:text-[#C6A477]"
                  >
                    <Instagram className="h-4 w-4 text-[#C6A477]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={SALON_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2EDE4] transition-colors hover:text-[#C6A477]"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
