import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Layers,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CATEGORIES,
  CJ_AFFILIATE_URL,
  computeUnitEconomics,
  DropshipProduct,
  FEATURED_PRODUCTS,
  ProductCategory,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

type SortOption = 'margin-desc' | 'dispatch-asc' | 'cost-asc';

interface CatalogSectionProps {
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onInspectProduct: (product: DropshipProduct) => void;
  onOpenShortlist: () => void;
}

export function CatalogSection({
  shortlistIds,
  onToggleShortlist,
  onInspectProduct,
  onOpenShortlist,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('margin-desc');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = FEATURED_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.warehouse.toLowerCase().includes(query) ||
        product.skuRef.toLowerCase().includes(query) ||
        product.summary.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'margin-desc') {
        const marginA = computeUnitEconomics(
          a.cjUnitCost,
          a.shippingEstimate,
          a.suggestedRetail
        ).marginPct;
        const marginB = computeUnitEconomics(
          b.cjUnitCost,
          b.shippingEstimate,
          b.suggestedRetail
        ).marginPct;
        return marginB - marginA;
      }
      if (sortBy === 'dispatch-asc') {
        return a.dispatchDaysMax - b.dispatchDaysMax;
      }
      return a.cjUnitCost + a.shippingEstimate - (b.cjUnitCost + b.shippingEstimate);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const showDirectoryCard = selectedCategory === 'All' && searchQuery.trim() === '';

  return (
    <section id="catalog" className="py-16 lg:py-20 border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#52525B] mb-2">
              Curated Product Index · Q4 2026 Winning SKUs
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] [text-wrap:balance]">
              Featured dropshipping products ready to source
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenShortlist}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E5E3DC] hover:bg-[#F3F2EE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Bookmark className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
            <span>Sourcing Shortlist</span>
            <span className="font-mono tabular-nums text-xs text-[#52525B]">
              ({shortlistIds.length})
            </span>
          </button>
        </div>

        {/* Interactive Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E5E3DC]">
          {/* Category Segmented Tabs */}
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F2EE] rounded-lg border border-[#E5E3DC]"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search SKU, product, hub..."
                aria-label="Search featured products"
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#E5E3DC] rounded-lg text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#18181B]"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="w-4 h-4 text-[#71717A] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-10 pl-9 pr-8 text-sm bg-white border border-[#E5E3DC] rounded-lg text-[#18181B] focus:outline-none focus:border-[#18181B] cursor-pointer"
              >
                <option value="margin-desc">Sort: Highest Margin</option>
                <option value="dispatch-asc">Sort: Fastest Dispatch</option>
                <option value="cost-asc">Sort: Lowest Supply Cost</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 px-6 text-center bg-white border border-[#E5E3DC] rounded-xl">
            <p className="font-display text-lg font-semibold text-[#18181B]">
              No products matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1.5 text-sm text-[#52525B]">
              Try clearing your filter or search directly inside CJ Dropshipping&apos;s full
              catalog.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2.5 text-sm font-medium text-[#18181B] bg-[#F3F2EE] hover:bg-[#E8E6DF] rounded-lg transition-colors"
              >
                Reset Filters
              </button>
              <a
                href={CJ_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors"
              >
                <span>Search Full CJ Catalog</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const econ = computeUnitEconomics(
                product.cjUnitCost,
                product.shippingEstimate,
                product.suggestedRetail
              );
              const isSaved = shortlistIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white border border-[#E5E3DC] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  {/* 4:3 Product Studio Photo */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F2EE] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                    aria-label={`Inspect unit economics for ${product.name}`}
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      title={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Card Content */}
                  <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
                    <div>
                      {/* Zero-pill unboxed metadata */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B]">
                        <span className="font-medium text-[#18181B]">{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.warehouse}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.dispatchWindow}</span>
                      </div>

                      <h3 className="mt-2 font-display text-base sm:text-[17px] font-semibold text-[#18181B] leading-snug">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left hover:text-[#C2410C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#52525B] leading-relaxed line-clamp-2">
                        {product.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E5E3DC]">
                      {/* Tabular Financial Strip */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div>
                          <span className="block text-[11px] text-[#52525B]">CJ Landed</span>
                          <span className="font-mono tabular-nums text-sm font-medium text-[#18181B]">
                            ${econ.landedCost.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[11px] text-[#52525B]">Retail Price</span>
                          <span className="font-mono tabular-nums text-sm font-medium text-[#18181B]">
                            ${product.suggestedRetail.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[11px] text-[#52525B]">Gross Profit</span>
                          <span className="font-mono tabular-nums text-sm font-medium text-[#15803D]">
                            +${econ.grossProfit.toFixed(2)} ({Math.round(econ.marginPct)}%)
                          </span>
                        </div>
                      </div>

                      {/* Card Action Row */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="flex-1 h-10 px-3 text-xs sm:text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap"
                        >
                          Inspect &amp; Source
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleShortlist(product.id)}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `Remove ${product.name} from shortlist`
                              : `Save ${product.name} to shortlist`
                          }
                          className={`inline-flex items-center justify-center h-10 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                            isSaved
                              ? 'bg-[#C2410C]/10 border-[#C2410C]/30 text-[#9A3412]'
                              : 'bg-white border-[#E5E3DC] text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE]'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                              <span>Saved</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                              <span>Save</span>
                            </>
                          )}
                        </button>

                        <a
                          href={CJ_AFFILIATE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${product.name} offer on CJ Dropshipping`}
                          title="Open CJ Dropshipping Offers"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E3DC] text-[#18181B] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Slot 6: Editorial CJ Full Catalog Expansion Card */}
            {showDirectoryCard && (
              <aside className="flex flex-col justify-between bg-[#18181B] text-[#FAF9F6] rounded-xl p-6 sm:p-7 border border-[#18181B]">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                    <span>Full Supplier Directory</span>
                    <Layers className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] leading-snug">
                    Browse 500,000+ additional SKUs directly on CJ Dropshipping.
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                    Submit a custom sourcing link from any marketplace, request print-on-demand
                    variants, or filter by regional warehouse stock inside the CJ Offers portal.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <dl className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <dt className="text-xs text-[#A1A1AA]">Sourcing Requests</dt>
                      <dd className="font-mono tabular-nums text-base font-medium text-white mt-0.5">
                        24h Quote
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#A1A1AA]">Store Integrations</dt>
                      <dd className="font-mono tabular-nums text-base font-medium text-white mt-0.5">
                        Shopify · Woo
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={CJ_AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Explore Full CJ Offers</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
