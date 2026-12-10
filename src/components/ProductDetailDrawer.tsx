import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Check, X } from 'lucide-react';
import {
  CJ_AFFILIATE_URL,
  computeUnitEconomics,
  DropshipProduct,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailDrawerProps {
  product: DropshipProduct | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleShortlist: (id: string) => void;
}

export function ProductDetailDrawer({
  product,
  isSaved,
  onClose,
  onToggleShortlist,
}: ProductDetailDrawerProps) {
  const [customRetail, setCustomRetail] = useState<number>(74);
  const [dailyOrders, setDailyOrders] = useState<number>(10);

  useEffect(() => {
    if (product) {
      setCustomRetail(product.suggestedRetail);
      setDailyOrders(10);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const econ = computeUnitEconomics(
    product.cjUnitCost,
    product.shippingEstimate,
    customRetail
  );
  const monthlyGrossProfit = econ.grossProfit * dailyOrders * 30;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#18181B]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAF9F6] h-full overflow-y-auto border-l border-[#E5E3DC] shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Sticky Drawer Header */}
          <div className="sticky top-0 z-10 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E3DC] px-6 py-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#52525B] truncate">
                {product.skuRef} · {product.warehouse}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E3DC] bg-white text-[#18181B] hover:bg-[#F3F2EE] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E5E3DC] bg-[#F3F2EE]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                title={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                <span className="font-medium text-[#18181B]">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.dispatchWindow}</span>
                <span aria-hidden="true">·</span>
                <span>MOQ {product.moq} unit</span>
              </div>
              <h2
                id="drawer-product-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#18181B]"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">{product.summary}</p>
            </div>

            {/* Interactive Retail Price Simulator */}
            <div className="bg-white border border-[#E5E3DC] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#18181B]">
                  Live Unit Margin Simulator
                </h3>
                <span className="font-mono tabular-nums text-xs text-[#52525B]">
                  Weight {product.weightGrams}g
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs text-[#52525B] mb-1">Your Retail Price</span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={customRetail}
                    onChange={(e) => setCustomRetail(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-10 px-3 font-mono tabular-nums text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs text-[#52525B] mb-1">Daily Orders</span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={dailyOrders}
                    onChange={(e) => setDailyOrders(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-10 px-3 font-mono tabular-nums text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B]"
                  />
                </label>
              </div>

              <dl className="pt-3 border-t border-[#E5E3DC] space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#52525B]">CJ Supply Cost</dt>
                  <dd className="font-mono tabular-nums text-[#18181B]">
                    ${product.cjUnitCost.toFixed(2)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#52525B]">Estimated Local Shipping</dt>
                  <dd className="font-mono tabular-nums text-[#18181B]">
                    ${product.shippingEstimate.toFixed(2)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#52525B]">Processing Fee (2.9% + $0.30)</dt>
                  <dd className="font-mono tabular-nums text-[#18181B]">
                    ${econ.paymentFee.toFixed(2)}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E5E3DC] font-semibold">
                  <dt className="text-[#18181B]">Gross Profit / Unit</dt>
                  <dd className="font-mono tabular-nums text-[#15803D]">
                    +${econ.grossProfit.toFixed(2)} ({econ.marginPct.toFixed(1)}%)
                  </dd>
                </div>
                <div className="flex justify-between text-xs">
                  <dt className="text-[#52525B]">
                    30-Day Gross Profit ({dailyOrders} orders/day)
                  </dt>
                  <dd className="font-mono tabular-nums font-medium text-[#18181B]">
                    ${monthlyGrossProfit.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Ad Angle & Hardware Specs */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-[#18181B]">Proven Marketing Angle</h3>
                <p className="mt-1 text-sm text-[#52525B] leading-relaxed">{product.adAngle}</p>
                <p className="mt-1.5 text-xs text-[#52525B]">
                  Primary Audience: <span className="text-[#18181B]">{product.targetAudience}</span>
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#18181B]">Product Specifications</h3>
                <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#52525B]">
                  {product.specs.map((spec) => (
                    <li
                      key={spec}
                      className="px-3 py-2 bg-white border border-[#E5E3DC] rounded-lg text-[#18181B]"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Conversion Footer */}
        <div className="sticky bottom-0 bg-[#FAF9F6]/95 backdrop-blur-sm border-t border-[#E5E3DC] p-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleShortlist(product.id)}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              isSaved
                ? 'bg-[#C2410C]/10 border-[#C2410C]/30 text-[#9A3412]'
                : 'bg-white border-[#E5E3DC] text-[#18181B] hover:bg-[#F3F2EE]'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>In Shortlist</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                <span>Add to Shortlist</span>
              </>
            )}
          </button>

          <a
            href={CJ_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap"
          >
            <span>Source on CJ Dropshipping</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
