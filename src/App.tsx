import { useEffect, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { FulfillmentAndFaq } from './components/FulfillmentAndFaq';
import { Hero } from './components/Hero';
import { MarginCalculator } from './components/MarginCalculator';
import { Navbar } from './components/Navbar';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { DropshipProduct } from './data/products';

const SHORTLIST_STORAGE_KEY = 'sourcedwell_cj_shortlist_v1';

export default function App() {
  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((item): item is string => typeof item === 'string');
        }
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }
    return ['anodized-led-desk-lamp'];
  });

  const [inspectedProduct, setInspectedProduct] = useState<DropshipProduct | null>(null);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlistIds));
    } catch {
      // Ignore storage write errors
    }
  }, [shortlistIds]);

  const handleToggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B]">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onInspectProduct={setInspectedProduct}
          onOpenShortlist={() => setShortlistOpen(true)}
        />
        <MarginCalculator />
        <FulfillmentAndFaq />
      </main>

      <Footer />

      <ProductDetailDrawer
        product={inspectedProduct}
        isSaved={inspectedProduct ? shortlistIds.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onToggleShortlist={handleToggleShortlist}
      />

      <ShortlistDrawer
        isOpen={shortlistOpen}
        shortlistIds={shortlistIds}
        onClose={() => setShortlistOpen(false)}
        onRemoveItem={(id) =>
          setShortlistIds((prev) => prev.filter((item) => item !== id))
        }
      />
    </div>
  );
}
