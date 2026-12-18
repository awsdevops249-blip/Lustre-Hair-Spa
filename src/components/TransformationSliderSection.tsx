import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GENERATED_ASSETS, buildDirectWhatsAppUrl } from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { EditorialReveal, GoldLineSweep } from './LuxuryMotion';

export function TransformationSliderSection() {
  const [sliderPosition, setSliderPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(6, Math.min(94, rawPercent));
    setSliderPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(6, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(94, prev + 4));
    }
  };

  return (
    <section className="relative bg-[#F2EDE4] py-20 text-[#29251F] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-[0.24em] text-[#18271F]/75 uppercase">
                Hair Transformation
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#18271F] sm:text-4xl lg:text-5xl">
                Visible silkiness, sealed cuticles &amp; luminous shine.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#29251F]/80 sm:text-base">
                Drag the champagne slider across the portrait to compare dehydrated, frizz-prone
                hair before consultation with the mirror-smooth finish achieved after intensive
                keratin and restorative lipid spa therapy.
              </p>
            </EditorialReveal>

            <GoldLineSweep className="my-8" />

            <EditorialReveal delay={0.12}>
              <dl className="space-y-4 text-sm">
                <div className="flex items-baseline justify-between border-b border-[#29251F]/10 pb-3">
                  <dt className="text-[#29251F]/70">Featured Ritual</dt>
                  <dd className="font-medium text-[#18271F]">Keratin &amp; Lipid Spa Seal</dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#29251F]/10 pb-3">
                  <dt className="text-[#29251F]/70">Focus Outcome</dt>
                  <dd className="font-medium text-[#18271F]">Frizz Control &amp; Cuticle Gloss</dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#29251F]/10 pb-3">
                  <dt className="text-[#29251F]/70">Care Note</dt>
                  <dd className="font-medium text-[#18271F]">Individual results vary by hair history</dd>
                </div>
              </dl>

              <div className="mt-8">
                <a
                  href={buildDirectWhatsAppUrl(
                    'I would like to book a hair transformation consultation (Keratin / Hair Botox).'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#18271F] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#F2EDE4] transition-colors hover:bg-[#C6A477] hover:text-[#18271F]"
                >
                  BOOK CONSULTATION
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Interactive Before/After Slider */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label="Before and after hair transformation comparison slider"
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={Math.round(sliderPosition)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden border border-[#18271F]/20 bg-[#18271F] touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
              >
                {/* AFTER image (Full base layer) */}
                <LuxuryImage
                  src={GENERATED_ASSETS.afterHair}
                  alt="After hair transformation: glossy, smooth, healthy dark hair"
                  className="pointer-events-none h-full w-full object-cover object-center"
                />

                {/* BEFORE image (Clipped left overlay) */}
                <div
                  aria-hidden="true"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <LuxuryImage
                    src={GENERATED_ASSETS.beforeHair}
                    alt="Before hair transformation: dry, frizzy wavy dark hair"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Labels */}
                <span className="pointer-events-none absolute left-4 top-4 bg-[#18271F]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#F2EDE4] uppercase backdrop-blur-sm">
                  Before
                </span>
                <span className="pointer-events-none absolute right-4 top-4 bg-[#18271F]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#C6A477] uppercase backdrop-blur-sm">
                  After
                </span>

                {/* Gold Divider Line & Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${sliderPosition}%` }}
                  className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
                >
                  <div className="h-full w-[2px] bg-[#C6A477] shadow-[0_0_12px_rgba(198,164,119,0.6)]" />
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F2EDE4] bg-[#C6A477] text-[#18271F] shadow-lg">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs tracking-[0.12em] text-[#29251F]/60">
                Drag horizontally or use Left / Right arrow keys to compare
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
