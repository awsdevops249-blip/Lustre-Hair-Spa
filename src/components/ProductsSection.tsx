import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import {
  GENERATED_ASSETS,
  LUXURY_PRODUCTS,
  buildDirectWhatsAppUrl,
} from '../data/salonData';
import { LuxuryImage } from './LuxuryImage';
import { EditorialReveal, GoldLineSweep, LUXURY_EASE, TiltCard } from './LuxuryMotion';

export function ProductsSection() {
  const [activeProductId, setActiveProductId] = useState(LUXURY_PRODUCTS[0].id);
  const prefersReduced = useReducedMotion();

  const selectedProduct =
    LUXURY_PRODUCTS.find((p) => p.id === activeProductId) ?? LUXURY_PRODUCTS[0];

  return (
    <section className="relative overflow-hidden bg-[#18271F] py-20 text-[#F2EDE4] sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 3D Product Showcase Frame */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <TiltCard>
                <div className="relative aspect-[4/3] overflow-hidden border border-[#C6A477]/35 bg-[#111C16] p-3 shadow-2xl">
                  <div className="relative h-full w-full overflow-hidden">
                    <motion.div
                      animate={
                        prefersReduced
                          ? undefined
                          : { y: [0, -6, 0] }
                      }
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full w-full"
                    >
                      <LuxuryImage
                        src={GENERATED_ASSETS.productsCollection}
                        alt="Luxury hair care collection featuring nourishing shampoo, restorative conditioner, illuminating serum, and treatment masks"
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#111C16]/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] tracking-[0.2em] text-[#C6A477] uppercase">
                          In-Salon &amp; Home Care
                        </p>
                        <p className="mt-1 font-serif text-2xl text-[#F2EDE4]">
                          {selectedProduct.name}
                        </p>
                      </div>
                      <span className="text-xs tracking-[0.14em] text-[#D8C8B3] tabular-nums">
                        {selectedProduct.volume}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </EditorialReveal>
          </div>

          {/* Right Interactive Product Catalogue */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <p className="text-xs font-medium tracking-[0.24em] text-[#C6A477] uppercase">
                Signature Care Collection
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] text-[#F2EDE4] sm:text-4xl lg:text-5xl">
                Botanical formulations crafted for ritual continuity at home.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D8C8B3] sm:text-base">
                Maintain post-spa lustre between salon visits with our proprietary cleansers,
                ceramide masks, and lightweight protective serums, recommended exclusively after
                specialist consultation.
              </p>
            </EditorialReveal>

            <GoldLineSweep className="my-8" />

            {/* Interactive Product Selector List */}
            <div className="space-y-2.5" role="listbox" aria-label="Luxury hair care products">
              {LUXURY_PRODUCTS.map((product) => {
                const isSelected = product.id === selectedProduct.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setActiveProductId(product.id)}
                    className={`w-full border px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] ${
                      isSelected
                        ? 'border-[#C6A477] bg-[#111C16]/80'
                        : 'border-[#C6A477]/20 bg-transparent hover:border-[#C6A477]/55'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-serif text-xl font-medium text-[#F2EDE4]">
                        {product.name}
                      </span>
                      <span className="text-xs tracking-[0.14em] text-[#C6A477] tabular-nums">
                        {product.category} · {product.volume}
                      </span>
                    </div>

                    {isSelected && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: LUXURY_EASE }}
                        className="mt-2.5 border-t border-[#C6A477]/15 pt-2.5"
                      >
                        <p className="text-sm leading-relaxed text-[#D8C8B3]">
                          {product.description}
                        </p>
                        <p className="mt-1.5 text-xs tracking-[0.12em] text-[#C6A477]">
                          Focus: {product.keyFocus}
                        </p>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href={buildDirectWhatsAppUrl(
                  `I would like to enquire about ${selectedProduct.name} (${selectedProduct.volume}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#C6A477] bg-[#C6A477] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#18271F] transition-colors hover:bg-[#DEC49D] hover:border-[#DEC49D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>ENQUIRE ABOUT HOME CARE</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
