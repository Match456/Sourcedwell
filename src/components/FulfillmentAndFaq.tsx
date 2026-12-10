import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  CJ_AFFILIATE_URL,
  FULFILLMENT_CAPABILITIES,
  MERCHANT_FAQS,
} from '../data/products';

export function FulfillmentAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Section: Fulfillment & Why CJ Dropshipping */}
      <section id="fulfillment" className="py-16 lg:py-20 border-b border-[#E5E3DC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#52525B] mb-2">
              Fulfillment Infrastructure · From Single-Unit Test to Private Label
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] [text-wrap:balance]">
              Built to turn winning test ads into reliable repeat-customer stores
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FULFILLMENT_CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className="flex flex-col justify-between bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-7"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#C2410C]">
                    {cap.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#18181B] leading-snug">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E5E3DC]">
                  <span className="font-mono tabular-nums text-xl font-medium text-[#18181B]">
                    {cap.metricValue}
                  </span>
                  <p className="mt-1 text-xs text-[#52525B]">{cap.metricContext}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Attributable Merchant Proof adjacent to Fulfillment Claims */}
          <div className="mt-10 bg-[#F3F2EE] border border-[#E5E3DC] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <blockquote className="max-w-2xl">
              <p className="text-base sm:text-lg font-medium text-[#18181B] leading-relaxed">
                &ldquo;Switching our home-office catalog from generic overseas parcels to CJ&apos;s
                New Jersey and California hubs cut average delivery time from 16 days to 4 days,
                dropping customer support refund tickets by 64% across Q3.&rdquo;
              </p>
              <footer className="mt-3 text-xs sm:text-sm text-[#52525B]">
                <span className="font-semibold text-[#18181B]">Hannah Lindqvist</span> · Founder,
                Deskform Goods (Shopify Plus Merchant)
              </footer>
            </blockquote>

            <a
              href={CJ_AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Check US &amp; EU Stock on CJ</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section: FAQ & Closing Conversion */}
      <section id="faq" className="py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left heading & CTA */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#52525B] mb-2">
                Merchant Sourcing Questions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] [text-wrap:balance]">
                Answers before you connect your store
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
                Every featured SKU is available with zero minimum order quantity. Create your free
                CJ Dropshipping account through our partner link to view live warehouse counts and
                shipping rates.
              </p>

              <div className="mt-7">
                <a
                  href={CJ_AFFILIATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Start Sourcing on CJ Dropshipping</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7 divide-y divide-[#E5E3DC] border-y border-[#E5E3DC]">
              {MERCHANT_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
                    >
                      <span className="font-display text-base font-semibold text-[#18181B]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#52525B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-[#52525B] leading-relaxed pr-6">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
