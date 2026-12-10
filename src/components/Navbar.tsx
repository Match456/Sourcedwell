import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CJ_AFFILIATE_URL } from '../data/products';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
        >
          Sourcedwell
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <a
            href="#catalog"
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Catalog
          </a>
          <a
            href="#calculator"
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Margin Tool
          </a>
          <a
            href="#fulfillment"
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Fulfillment
          </a>
          <a
            href="#faq"
            className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={CJ_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            <span>Claim CJ Offers</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E3DC] text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E5E3DC] bg-[#FAF9F6] px-5 py-4 flex flex-col gap-3"
        >
          <a
            href="#catalog"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-sm font-medium text-[#18181B]"
          >
            Catalog
          </a>
          <a
            href="#calculator"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-sm font-medium text-[#18181B]"
          >
            Margin Tool
          </a>
          <a
            href="#fulfillment"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-sm font-medium text-[#18181B]"
          >
            Fulfillment
          </a>
          <a
            href="#faq"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-sm font-medium text-[#18181B]"
          >
            FAQ
          </a>
        </nav>
      )}
    </header>
  );
}
