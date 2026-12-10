import { useState } from 'react';
import { ArrowUpRight, Calculator } from 'lucide-react';
import {
  CJ_AFFILIATE_URL,
  computeUnitEconomics,
  FEATURED_PRODUCTS,
} from '../data/products';

export function MarginCalculator() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(FEATURED_PRODUCTS[0].id);
  const [cjCost, setCjCost] = useState<number>(FEATURED_PRODUCTS[0].cjUnitCost);
  const [shippingCost, setShippingCost] = useState<number>(FEATURED_PRODUCTS[0].shippingEstimate);
  const [retailPrice, setRetailPrice] = useState<number>(FEATURED_PRODUCTS[0].suggestedRetail);
  const [adCpa, setAdCpa] = useState<number>(18.0);
  const [dailyOrders, setDailyOrders] = useState<number>(15);

  const handlePresetChange = (id: string) => {
    setSelectedPresetId(id);
    const match = FEATURED_PRODUCTS.find((p) => p.id === id);
    if (match) {
      setCjCost(match.cjUnitCost);
      setShippingCost(match.shippingEstimate);
      setRetailPrice(match.suggestedRetail);
    }
  };

  const econ = computeUnitEconomics(cjCost, shippingCost, retailPrice);
  const netProfitPerUnit = econ.grossProfit - adCpa;
  const netMarginAfterAds = retailPrice > 0 ? (netProfitPerUnit / retailPrice) * 100 : 0;
  const monthlyRevenue = retailPrice * dailyOrders * 30;
  const monthlyNetProfit = netProfitPerUnit * dailyOrders * 30;

  return (
    <section id="calculator" className="py-16 lg:py-20 bg-[#F3F2EE] border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#52525B] mb-2">
            Pre-Launch Financial Check · Real-Time Unit Economics
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] [text-wrap:balance]">
            Model your profit margin and break-even ROAS before running ads
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Inputs Panel */}
          <div className="lg:col-span-7 bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5E3DC]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                  <Calculator className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                  <span>Load Featured SKU Preset</span>
                </div>
                <select
                  value={selectedPresetId}
                  onChange={(e) => handlePresetChange(e.target.value)}
                  aria-label="Select featured product preset"
                  className="h-9 px-3 text-xs sm:text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B] max-w-[240px] truncate"
                >
                  {FEATURED_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-xs font-medium text-[#52525B] mb-1.5">
                    CJ Product Cost (USD)
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={cjCost}
                    onChange={(e) => setCjCost(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-11 px-3.5 font-mono tabular-nums text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B] focus:outline-none focus:border-[#18181B]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Warehouse Shipping (USD)
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={shippingCost}
                    onChange={(e) => setShippingCost(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-11 px-3.5 font-mono tabular-nums text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B] focus:outline-none focus:border-[#18181B]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Store Retail Price (USD)
                  </span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={retailPrice}
                    onChange={(e) => setRetailPrice(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-11 px-3.5 font-mono tabular-nums text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B] focus:outline-none focus:border-[#18181B]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Target Ad Cost per Order / CPA (USD)
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={adCpa}
                    onChange={(e) => setAdCpa(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-11 px-3.5 font-mono tabular-nums text-sm bg-[#FAF9F6] border border-[#E5E3DC] rounded-lg text-[#18181B] focus:outline-none focus:border-[#18181B]"
                  />
                </label>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5E3DC]">
                <div className="flex items-center justify-between text-xs font-medium text-[#52525B] mb-2">
                  <span>Daily Order Volume Assumption</span>
                  <span className="font-mono tabular-nums text-sm text-[#18181B]">
                    {dailyOrders} orders / day
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={dailyOrders}
                  onChange={(e) => setDailyOrders(Number(e.target.value))}
                  aria-label="Daily order volume"
                  className="w-full accent-[#C2410C] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#71717A] mt-1">
                  <span>1/day</span>
                  <span>25/day</span>
                  <span>50/day</span>
                  <span>100/day</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Financial Breakdown */}
          <div className="lg:col-span-5 bg-[#18181B] text-[#FAF9F6] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#A1A1AA]">Projected 30-Day Store Outcome</p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <span
                  className={`font-mono tabular-nums text-3xl sm:text-4xl font-medium tracking-tight ${
                    monthlyNetProfit >= 0 ? 'text-white' : 'text-[#FCA5A5]'
                  }`}
                >
                  {monthlyNetProfit >= 0 ? '+' : '-'}$
                  {Math.abs(monthlyNetProfit).toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  })}
                </span>
                <span className="text-xs font-mono tabular-nums text-[#A1A1AA]">
                  net / 30 days
                </span>
              </div>

              <dl className="mt-6 space-y-3.5 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#D4D4D8]">Landed COGS (Product + Ship)</dt>
                  <dd className="font-mono tabular-nums text-white">
                    ${econ.landedCost.toFixed(2)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#D4D4D8]">Card Fee (2.9% + $0.30)</dt>
                  <dd className="font-mono tabular-nums text-white">
                    ${econ.paymentFee.toFixed(2)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#D4D4D8]">Gross Margin (Before Ads)</dt>
                  <dd className="font-mono tabular-nums text-[#86EFAC]">
                    ${econ.grossProfit.toFixed(2)} ({econ.marginPct.toFixed(1)}%)
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#D4D4D8]">Net Profit / Order (After Ads)</dt>
                  <dd
                    className={`font-mono tabular-nums ${
                      netProfitPerUnit >= 0 ? 'text-white' : 'text-[#FCA5A5]'
                    }`}
                  >
                    {netProfitPerUnit >= 0 ? '+' : '-'}${Math.abs(netProfitPerUnit).toFixed(2)} (
                    {netMarginAfterAds.toFixed(1)}%)
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/15">
                  <dt className="text-[#D4D4D8]">Break-Even Ad ROAS</dt>
                  <dd className="font-mono tabular-nums font-medium text-white">
                    {econ.breakEvenRoas > 0 ? `${econ.breakEvenRoas.toFixed(2)}x` : 'N/A'}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#D4D4D8]">30-Day Gross Revenue</dt>
                  <dd className="font-mono tabular-nums text-white">
                    ${monthlyRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href={CJ_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Lock In Supplier Pricing on CJ</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
