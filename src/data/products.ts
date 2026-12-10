export const CJ_AFFILIATE_URL =
  'https://www.cjdropshipping.com/ouroffers?token=bc0c22f2-5a50-4e09-8083-27c43c49b11b';

export type ProductCategory =
  | 'All'
  | 'Home & Desk'
  | 'Smart Wellness'
  | 'Outdoor Gear'
  | 'Pet & Utility';

export interface DropshipProduct {
  id: string;
  skuRef: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  warehouse: string;
  dispatchWindow: string;
  dispatchDaysMax: number;
  cjUnitCost: number;
  shippingEstimate: number;
  suggestedRetail: number;
  weightGrams: number;
  moq: number;
  image: string;
  summary: string;
  adAngle: string;
  targetAudience: string;
  specs: string[];
  podOrCustomAvailable: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Home & Desk',
  'Smart Wellness',
  'Outdoor Gear',
  'Pet & Utility',
];

export const FEATURED_PRODUCTS: DropshipProduct[] = [
  {
    id: 'anodized-led-desk-lamp',
    skuRef: 'CJ-HD-4082',
    name: 'Anodized Aluminum Wireless-Base Desk Lamp',
    category: 'Home & Desk',
    warehouse: 'US & CN Warehouse',
    dispatchWindow: '2–5d US Local',
    dispatchDaysMax: 5,
    cjUnitCost: 19.4,
    shippingEstimate: 6.8,
    suggestedRetail: 74.0,
    weightGrams: 820,
    moq: 1,
    image: '/src/assets/images/product_desk_lamp_1796819856919.jpg',
    summary:
      'Dual-hinge matte aluminum task light with integrated 15W Qi phone charging pad and stepless color temperature control.',
    adAngle:
      'Highlight clutter-free desk setups by replacing both a task lamp and a bedside charging brick in one architectural piece.',
    targetAudience: 'Remote professionals, home office builders, and minimalist workspace buyers',
    specs: [
      '15W Qi fast wireless base',
      '3000K–6000K stepless dimming',
      'Anodized matte alloy arm',
      'USB-C power delivery included',
    ],
    podOrCustomAvailable: true,
  },
  {
    id: 'portable-electric-espresso',
    skuRef: 'CJ-KW-2194',
    name: 'Compact Portable Electric Espresso Maker',
    category: 'Home & Desk',
    warehouse: 'US & EU Warehouse',
    dispatchWindow: '3–5d US/EU Local',
    dispatchDaysMax: 5,
    cjUnitCost: 24.5,
    shippingEstimate: 7.4,
    suggestedRetail: 89.0,
    weightGrams: 640,
    moq: 1,
    image: '/src/assets/images/product_espresso_brewer_1796819856820.jpg',
    summary:
      'USB-C rechargeable self-heating travel espresso brewer compatible with ground coffee and standard Nespresso-style capsules.',
    adAngle:
      'Show side-by-side cost comparison against daily $6 cafe visits during road trips, flights, and job-site mornings.',
    targetAudience: 'Daily commuters, van-life travelers, and specialty coffee enthusiasts',
    specs: [
      '20-bar high-pressure extraction',
      '7500mAh self-heating battery',
      'Dual ground & capsule basket',
      'Food-grade stainless chamber',
    ],
    podOrCustomAvailable: true,
  },
  {
    id: 'cordless-heated-neck-massager',
    skuRef: 'CJ-SW-7731',
    name: 'Cordless Heated Shiatsu Neck & Shoulder Wrap',
    category: 'Smart Wellness',
    warehouse: 'US & DE Warehouse',
    dispatchWindow: '2–4d Local Express',
    dispatchDaysMax: 4,
    cjUnitCost: 16.8,
    shippingEstimate: 5.9,
    suggestedRetail: 68.0,
    weightGrams: 710,
    moq: 1,
    image: '/src/assets/images/product_neck_massager_1796819856890.jpg',
    summary:
      'Hands-free ergonomic percussion and kneading massager with breathable grey linen sleeve and dual-level infrared warmth.',
    adAngle:
      'Lead with instant end-of-workday tension relief without bulky corded massage chairs or recurring chiropractor visits.',
    targetAudience: 'Desk workers, frequent flyers, and athletic recovery shoppers',
    specs: [
      '42°C constant thermal compress',
      'Washable removable fabric cover',
      '120-minute cordless battery',
      'Quiet brushless 42dB motor',
    ],
    podOrCustomAvailable: true,
  },
  {
    id: 'collapsible-solar-camp-lantern',
    skuRef: 'CJ-OG-5519',
    name: 'Brass & Olive Solar Camp Lantern Power Bank',
    category: 'Outdoor Gear',
    warehouse: 'US & CN Warehouse',
    dispatchWindow: '3–6d Dispatch',
    dispatchDaysMax: 6,
    cjUnitCost: 13.2,
    shippingEstimate: 4.9,
    suggestedRetail: 54.0,
    weightGrams: 460,
    moq: 1,
    image: '/src/assets/images/product_solar_lantern_1796819857281.jpg',
    summary:
      'Weather-sealed IPX5 outdoor lantern with monocrystalline top solar array, brushed brass bail handle, and 4400mAh USB output.',
    adAngle:
      'Pair weekend backcountry campsite aesthetics with practical emergency power-outage preparedness for households.',
    targetAudience: 'Car campers, overlanding drivers, and emergency preparedness buyers',
    specs: [
      '4400mAh bidirectional power bank',
      'Monocrystalline solar top panel',
      'IPX5 splash-resistant chassis',
      'Warm 2700K & bright 5000K modes',
    ],
    podOrCustomAvailable: false,
  },
  {
    id: 'cordless-pet-grooming-vacuum',
    skuRef: 'CJ-PU-8904',
    name: 'Low-Noise Pet Grooming Vacuum & Deshedder Kit',
    category: 'Pet & Utility',
    warehouse: 'US & UK Warehouse',
    dispatchWindow: '2–5d US/UK Local',
    dispatchDaysMax: 5,
    cjUnitCost: 29.6,
    shippingEstimate: 8.5,
    suggestedRetail: 109.0,
    weightGrams: 1380,
    moq: 1,
    image: '/src/assets/images/product_pet_groomer_1796819857795.jpg',
    summary:
      'Quiet suction grooming station that captures 99% of loose coat hair directly into a 1.5L canister while brushing.',
    adAngle:
      'Demonstrate a zero-mess living room shedding session that pays for itself after two skipped professional salon trips.',
    targetAudience: 'Multi-dog and cat households, double-coat breed owners',
    specs: [
      '50dB pet-safe acoustic motor',
      '4 quick-swap grooming heads',
      '1.5L one-touch dust bin',
      'HEPA washable stage filter',
    ],
    podOrCustomAvailable: true,
  },
];

export function computeUnitEconomics(
  cjCost: number,
  shipping: number,
  retailPrice: number,
  paymentFeeRate = 0.029,
  paymentFlatFee = 0.3
) {
  const landedCost = cjCost + shipping;
  const paymentFee = retailPrice * paymentFeeRate + paymentFlatFee;
  const grossProfit = retailPrice - landedCost - paymentFee;
  const marginPct = retailPrice > 0 ? (grossProfit / retailPrice) * 100 : 0;
  const breakEvenRoas = grossProfit > 0 ? retailPrice / grossProfit : 0;

  return {
    landedCost,
    paymentFee,
    grossProfit,
    marginPct,
    breakEvenRoas,
  };
}

export interface FulfillmentCapability {
  index: string;
  title: string;
  description: string;
  metricValue: string;
  metricContext: string;
}

export const FULFILLMENT_CAPABILITIES: FulfillmentCapability[] = [
  {
    index: '01.',
    title: 'Local US, EU & UK Warehouse Dispatch',
    description:
      'Route high-velocity SKUs from domestic fulfillment centers to cut parcel transit from weeks down to 2–5 business days with verifiable carrier tracking.',
    metricValue: '2–5 Days',
    metricContext: 'Average domestic delivery window across stocked US & EU hubs',
  },
  {
    index: '02.',
    title: 'Direct Store Sync & Zero MOQ Testing',
    description:
      'Connect Shopify, WooCommerce, or TikTok Shop in minutes. Test winning creatives with single-unit fulfillment before committing capital to bulk inventory.',
    metricValue: '$0 / mo',
    metricContext: 'Platform access fee with single-unit order fulfillment',
  },
  {
    index: '03.',
    title: 'Quality Inspection & Custom Brand Packaging',
    description:
      'Transition proven winners into private-label mailers, thank-you inserts, and multi-point warehouse QC checks once daily order volume scales.',
    metricValue: '48+ Hubs',
    metricContext: 'Partner warehouses and dedicated sourcing agents worldwide',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const MERCHANT_FAQS: FaqItem[] = [
  {
    question: 'Do I need upfront inventory or minimum order quantities to start on CJ Dropshipping?',
    answer:
      'No. Every product showcased here supports single-unit fulfillment (MOQ of 1). You only pay CJ Dropshipping for the product and shipping after your customer places an order in your store.',
  },
  {
    question: 'How do the CJ Dropshipping partner offers work through your link?',
    answer:
      'Clicking any sourcing CTA routes you directly to the official CJ Dropshipping Offers portal with our partner token attached. You get free account onboarding, access to featured supplier pricing, and direct sourcing request tools.',
  },
  {
    question: 'Can I filter for US or European warehouses to avoid slow overseas shipping?',
    answer:
      'Yes. Inside CJ Dropshipping you can filter inventory specifically by US, UK, German, or French local warehouses so parcels ship domestically in 2–5 business days via USPS, UPS, or DHL.',
  },
  {
    question: 'How accurate are the profit margins shown in the catalog?',
    answer:
      'Our unit economics display itemized CJ unit cost, estimated parcel shipping, and standard 2.9% + $0.30 card processing fees. Use the Margin & ROAS Calculator below to model your specific ad CPA and retail price before launching.',
  },
];
