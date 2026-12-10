import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CJ_AFFILIATE_URL } from '../data/products';
import { ResilientImage } from './ResilientImage';

const HERO_KPIS = [
  { value: '48+', label: 'Global & US/EU Warehouses' },
  { value: '2–5 Days', label: 'Domestic Parcel Dispatch' },
  { value: '0 MOQ', label: 'Single-Unit Order Testing' },
  { value: '62%', label: 'Median Featured Retail Margin' },
];

export function Hero() {
  return (
    <section className="border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left narrative column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B] mb-4">
                Official CJ Dropshipping Partner Guide · Verified Supplier Catalog
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#18181B] [text-wrap:balance] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                High-margin dropshipping products, vetted for fast dispatch.
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-[1.6] text-[#52525B] max-w-[54ch]">
                Compare landed supplier costs, US and European warehouse transit windows, and real
                unit margins before you spend a dollar on ads—then source directly through CJ
                Dropshipping with zero monthly subscription fees.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CJ_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                <span>Access CJ Dropshipping Offers</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#18181B] bg-[#F3F2EE] hover:bg-[#E8E6DF] border border-[#E5E3DC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Browse Featured SKUs</span>
                <ArrowDown className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right studio visual column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#E5E3DC] bg-[#F3F2EE]">
              <ResilientImage
                src="/src/assets/images/hero_fulfillment_studio_1796819857104.jpg"
                alt="Curated unbranded consumer products and fulfillment boxes arranged on a sunlit travertine packing desk"
                title="CJ Dropshipping Fulfillment Studio"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#18181B]/75 via-[#18181B]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-medium text-white/85">
                    Direct Factory Sourcing · Automated Shopify &amp; WooCommerce Sync
                  </p>
                  <p className="text-sm sm:text-base font-semibold mt-0.5">
                    Ready-to-ship inventory stocked across North America, Europe &amp; Asia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof KPI strip */}
        <div className="mt-10 pt-8 border-t border-[#E5E3DC] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {HERO_KPIS.map((kpi) => (
            <div key={kpi.label} className="flex flex-col">
              <span className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#18181B] tracking-tight">
                {kpi.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-[#52525B]">{kpi.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
