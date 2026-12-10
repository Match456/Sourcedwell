import { ArrowUpRight } from 'lucide-react';
import { CJ_AFFILIATE_URL } from '../data/products';

export function Footer() {
  return (
    <footer className="border-t border-[#E5E3DC] bg-[#F3F2EE]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-display text-base font-bold tracking-tight text-[#18181B]">
              Sourcedwell
            </span>
            <p className="mt-1 text-xs text-[#52525B]">
              Independent product curation &amp; unit-economics guide for CJ Dropshipping merchants.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52525B]">
            <a href="#catalog" className="hover:text-[#18181B] transition-colors">
              Catalog
            </a>
            <a href="#calculator" className="hover:text-[#18181B] transition-colors">
              Margin Tool
            </a>
            <a href="#fulfillment" className="hover:text-[#18181B] transition-colors">
              Fulfillment
            </a>
            <a
              href={CJ_AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#C2410C] hover:text-[#9A3412] transition-colors"
            >
              <span>CJ Offers Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-[#E5E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#52525B]">
          <p>
            Affiliate Partner Disclosure: Sourcedwell earns a referral commission when merchants
            sign up or source inventory via our CJ Dropshipping partner link at no extra cost to
            you.
          </p>
          <p className="shrink-0">&copy; {new Date().getFullYear()} Sourcedwell</p>
        </div>
      </div>
    </footer>
  );
}
