import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Trash2, X } from 'lucide-react';
import {
  CJ_AFFILIATE_URL,
  computeUnitEconomics,
  FEATURED_PRODUCTS,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ShortlistDrawerProps {
  isOpen: boolean;
  shortlistIds: string[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
}

export function ShortlistDrawer({
  isOpen,
  shortlistIds,
  onClose,
  onRemoveItem,
}: ShortlistDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const items = FEATURED_PRODUCTS.filter((p) => shortlistIds.includes(p.id));

  const totals = items.reduce(
    (acc, item) => {
      const econ = computeUnitEconomics(
        item.cjUnitCost,
        item.shippingEstimate,
        item.suggestedRetail
      );
      return {
        landed: acc.landed + econ.landedCost,
        retail: acc.retail + item.suggestedRetail,
        profit: acc.profit + econ.grossProfit,
      };
    },
    { landed: 0, retail: 0, profit: 0 }
  );

  const handleCopySummary = async () => {
    if (items.length === 0) return;
    const lines = [
      'CJ Dropshipping Sourcing Shortlist (via Sourcedwell)',
      `Partner Portal: ${CJ_AFFILIATE_URL}`,
      '',
      ...items.map((item) => {
        const econ = computeUnitEconomics(
          item.cjUnitCost,
          item.shippingEstimate,
          item.suggestedRetail
        );
        return `- ${item.skuRef} | ${item.name} | Landed $${econ.landedCost.toFixed(2)} | Retail $${item.suggestedRetail.toFixed(2)} | Est. Profit +$${econ.grossProfit.toFixed(2)}`;
      }),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#18181B]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF9F6] h-full overflow-y-auto border-l border-[#E5E3DC] shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="sticky top-0 z-10 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E3DC] px-6 py-4 flex items-center justify-between gap-4">
            <div>
              <h2
                id="shortlist-drawer-title"
                className="font-display text-lg font-bold text-[#18181B]"
              >
                Sourcing Shortlist ({items.length})
              </h2>
              <p className="text-xs text-[#52525B]">
                Prepare your SKU selection before opening CJ Offers
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shortlist"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E3DC] bg-white text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6">
            {items.length === 0 ? (
              <div className="py-12 px-4 text-center bg-white border border-[#E5E3DC] rounded-xl">
                <p className="text-sm font-medium text-[#18181B]">
                  Your sourcing shortlist is empty
                </p>
                <p className="mt-1.5 text-xs text-[#52525B]">
                  Save products from the catalog to compare combined unit costs and export SKU
                  references.
                </p>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => {
                  const econ = computeUnitEconomics(
                    item.cjUnitCost,
                    item.shippingEstimate,
                    item.suggestedRetail
                  );
                  return (
                    <li
                      key={item.id}
                      className="flex gap-3.5 p-3.5 bg-white border border-[#E5E3DC] rounded-xl"
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F3F2EE] shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          title={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#18181B] leading-snug line-clamp-2">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#71717A] hover:text-[#B91C1C] transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="mt-1 font-mono tabular-nums text-xs text-[#52525B]">
                          {item.skuRef} · Landed ${econ.landedCost.toFixed(2)} ·{' '}
                          <span className="text-[#15803D]">+${econ.grossProfit.toFixed(2)}</span>
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-[#FAF9F6]/95 backdrop-blur-sm border-t border-[#E5E3DC] p-6 space-y-4">
          {items.length > 0 && (
            <dl className="space-y-1.5 text-sm pb-3 border-b border-[#E5E3DC]">
              <div className="flex justify-between">
                <dt className="text-[#52525B]">Combined Sample Order Cost</dt>
                <dd className="font-mono tabular-nums text-[#18181B]">
                  ${totals.landed.toFixed(2)}
                </dd>
              </div>
              <div className="flex justify-between font-semibold">
                <dt className="text-[#18181B]">Combined Gross Profit / Basket</dt>
                <dd className="font-mono tabular-nums text-[#15803D]">
                  +${totals.profit.toFixed(2)}
                </dd>
              </div>
            </dl>
          )}

          <div className="flex flex-col gap-2.5">
            {items.length > 0 && (
              <button
                type="button"
                onClick={handleCopySummary}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E5E3DC] hover:bg-[#F3F2EE] rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                    <span>Shortlist Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy SKU Shortlist</span>
                  </>
                )}
              </button>
            )}

            <a
              href={CJ_AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Open CJ Dropshipping Offers</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
