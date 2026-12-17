import { IngredientInfo, JournalArticle, PolicyDocument, Product, ProductReview } from '../types';

export const BRAND = {
  name: 'VRKSA',
  tagline: 'Confidence Meets Care',
  sanskritMeaning:
    'VRKSA comes from the Sanskrit word Vṛkṣa, meaning “tree”, symbolizing life, growth, and sustainability. It reflects our mission to blend natural skincare with environmental responsibility. Just as a tree nurtures the Earth, VRKSA nurtures your skin using safe, effective ingredients — while planting trees with every purchase. More than a brand, VRKSA represents a deeper connection between Beauty, Wellness & Nature.',
  logoUrl: 'https://vrksa.in/cdn/shop/files/Logo_1.png',
  footerLogoUrl: 'https://vrksa.in/cdn/shop/files/footer_logo.png',
  tanBannerUrl: 'https://vrksa.in/cdn/shop/files/VRKSA_Tan_banner.jpg',
  heroSlideUrl: 'https://vrksa.in/cdn/shop/files/slider_02.webp',
  email: 'care@vrksa.in',
  phone: '+91 86514 13100',
  secondaryPhone: '+91 70333 08811',
  promoCode: 'UNLOCK30',
  promoDiscountPercent: 30,
  socials: {
    instagram: 'https://www.instagram.com/vrksa.in',
    facebook: 'https://www.facebook.com/profile.php?id=61573202472475',
    youtube: 'https://youtube.com/@vrksa.official',
  },
};

export const CONCERNS = [
  {
    id: 'brightness',
    title: 'Brightness & Glow',
    subtitle: 'Fade dark spots, tan & dullness',
    description: 'Vitamin C, Alpha-Arbutin, Mulberry & Niacinamide restore luminous clarity.',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/a98acf8a-a0b1-49ee-9eb4-f24e9772ae19.jpg?v=1773664097',
    targetHandle: 'hydraglow-face-serum',
  },
  {
    id: 'hydration',
    title: 'Deep Hydration',
    subtitle: 'Non-stripping barrier care',
    description: 'Hyaluronic Acid, Ceramides & Avocado lock in lasting supple moisture.',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/7022006e-77b8-4241-b992-13e8fb9e0e76.jpg?v=1773659033',
    targetHandle: 'vrksa-day-night-face-wash',
  },
  {
    id: 'sun-protection',
    title: 'Sun & Tan Protection',
    subtitle: 'UVA + UVB + Blue Light SPF 50++++',
    description: 'Zero white cast broad-spectrum protection enriched with Centella & Ceramides.',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/7c767215-d34b-4f5c-a522-cf3bec0c1bf2.jpg?v=1773657759',
    targetHandle: 'radiant-shield-spf-50-cream',
  },
  {
    id: 'oral-care',
    title: 'Oral & Herbal Care',
    subtitle: 'Alum + Nano-Hydroxyapatite',
    description: 'Strengthen enamel, soothe gums & freshen breath naturally without harsh burn.',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/82db99cf-35e9-4835-877e-550979dc058f.jpg?v=1773655329',
    targetHandle: 'supermint-alum-fresh-toothpaste',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '8962035679487',
    handle: 'vrksa-day-night-face-wash',
    title: 'VRKSA Day & Night Face Wash',
    shortTitle: 'Day & Night Face Wash',
    subtitle: 'pH-Balanced Gentle Hydrating & Clarifying Cleanser',
    category: 'Skincare',
    concerns: ['hydration', 'brightness'],
    sku: 'VDNFW',
    size: '100 ml',
    price: 999,
    compareAtPrice: 1099,
    badge: 'Bestseller',
    rating: 4.9,
    reviewCount: 9,
    inStock: true,
    images: [
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/7022006e-77b8-4241-b992-13e8fb9e0e76.jpg?v=1773659033',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8595_-_Copy.jpg?v=1773659033',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8390_-_Copy.jpg?v=1773659033',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8466_-_Copy_1.jpg?v=1773659033',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/1_e89a26ef-91a3-45ae-b52c-a09fdb6e4904.webp?v=1773664225',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/2_30ff1a45-77dd-4fb3-9a24-230a7415334f.webp?v=1773664225',
    ],
    description:
      'Start your day with a clean slate. Our Day & Night Face Wash gently removes dirt, sweat, excess oil, and melanin-laden impurities while preserving your skin’s natural moisture barrier and pH balance.',
    benefits: [
      'Gentle and effective cleansing with zero stripping & lasting moisture retention',
      'Visible radiance and clarity from the very first wash',
      'Preserves the skin’s natural pH balance',
      'Helps reduce blackheads and prevent acne formation',
      'Infused with antioxidants for youthful, calm, plump skin',
    ],
    keyActives: ['Salicylic Acid', 'Lactic Acid', 'Moringa Extract', 'Avocado Extract', 'Allantoin'],
    fullIngredients: [
      'Purified Water',
      'Allantoin',
      'Sodium Cocoyl Isethionate',
      'Decyl Glucoside',
      'Cocamidopropyl Betaine',
      'Glycerin',
      'Moringa Extract',
      'Avocado Extract',
      'Salicylic Acid',
      'Sodium Lactate',
      'Lactic Acid',
      'Coco-Glucoside',
      'Glyceryl Oleate',
      'Caprylyl Glycol',
      'Phenoxyethanol',
    ],
    howToUse: [
      'Apply a pea-sized amount onto damp face and neck and gently massage in upward circular motions.',
      'Leave on for 30 seconds so the botanicals and mild exfoliating actives cleanse deeply.',
      'Rinse thoroughly with lukewarm water and pat dry for refreshed, supple skin. Follow with HydraGlow Serum.',
    ],
    effectiveness: [
      {
        title: 'Deep Cleansing & Mild Exfoliation',
        detail: 'Salicylic acid and lactic acid clear pores and lift dead skin cells without abrading sensitive skin.',
      },
      {
        title: 'Brightening & Antioxidant Shield',
        detail: 'Moringa extract and Vitamin C antioxidants defend against free radicals and pollution-induced dullness.',
      },
      {
        title: 'Hydration & Barrier Comfort',
        detail: 'Avocado extract, Glycerin, and Allantoin soothe redness and keep dry or reactive skin soft after rinsing.',
      },
    ],
    faqs: [
      {
        question: 'Is this face wash suitable for dry or sensitive skin?',
        answer: 'Yes! Unlike harsh sulfate cleansers, it uses Sodium Cocoyl Isethionate, Glycerin, Allantoin, and Avocado Extract to cleanse without tightness.',
      },
      {
        question: 'Can I use it both morning and night?',
        answer: 'Yes. It is specifically balanced for twice-daily use—removing overnight oil in the morning and sunscreen, dust, and pollution at night.',
      },
      {
        question: 'How long does one 100 ml bottle last?',
        answer: 'Because only a pea-sized drop is needed per wash, one bottle typically lasts 6–8 weeks with twice-daily use.',
      },
    ],
    relatedHandles: ['hydraglow-face-serum', 'radiant-shield-spf-50-cream', 'vrksa-tan-defence-system'],
  },
  {
    id: '8962036007167',
    handle: 'hydraglow-face-serum',
    title: 'HydraGlow Face Serum',
    shortTitle: 'HydraGlow Face Serum',
    subtitle: 'Lightweight Dark-Spot Corrector & Radiance Elixir',
    category: 'Skincare',
    concerns: ['brightness', 'hydration'],
    sku: 'VHGFS',
    size: '30 ml',
    price: 999,
    compareAtPrice: 1099,
    badge: 'Most Loved',
    rating: 5.0,
    reviewCount: 8,
    inStock: true,
    images: [
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/a98acf8a-a0b1-49ee-9eb4-f24e9772ae19.jpg?v=1773664097',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/c5cfdfae-230d-4923-82bd-1b2599589190.jpg?v=1773664097',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8577_-_Copy.jpg?v=1773664097',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/3_242cfb3d-c1fe-4b78-b84c-485bb4197471.jpg?v=1773664097',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/1_5211c37e-71bb-46cf-9b8d-185a903b43e4.webp?v=1773664097',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/4_2660d959-b7fa-4222-b1ba-260ccbd490b1.webp?v=1773664097',
    ],
    description:
      'HydraGlow Face Serum is a fast-absorbing, featherlight elixir that envelops your skin with intense hydration and radiant clarity. Formulated with Alpha-Arbutin, Niacinamide, Mulberry, and Licorice Root, it visibly fades tan, dark spots, and uneven texture.',
    benefits: [
      'Ultra-lightweight, zero-grease formula that absorbs in seconds',
      'Visibly diminishes dark spots, sun tan, and post-acne marks',
      'Delivers long-lasting moisture retention & plump elasticity',
      'Minimizes appearance of fine lines while balancing excess oil',
      'Restores healthy, luminous glow suitable for humid Indian weather',
    ],
    keyActives: ['Alpha-Arbutin', 'Niacinamide', 'Mulberry Root', 'Licorice Root', 'Vitamin C (SAP)', 'Beta-Glucan'],
    fullIngredients: [
      'Purified Water',
      'Sodium Carboxymethyl Beta-Glucan',
      'Allantoin',
      'Betaine',
      'Glycerin',
      'Sodium PCA',
      'Pentylene Glycol',
      'Niacinamide',
      'Morus Alba (Mulberry) Root Extract',
      'Glycyrrhiza Glabra (Licorice) Root Extract',
      'Vaccinium Myrtillus (Bilberry) Fruit Extract',
      'Alpha-Arbutin',
      'Sodium Ascorbyl Phosphate',
      'Tocopherol (Vitamin E)',
    ],
    howToUse: [
      'Apply 2–3 drops onto clean, slightly damp face and neck after cleansing with VRKSA Day & Night Face Wash.',
      'Gently press and massage in upward circles until fully absorbed.',
      'In the morning, follow with Radiant Shield SPF 50++++ Cream to lock in hydration and prevent tanning.',
    ],
    effectiveness: [
      {
        title: 'Brightening & Even Tone',
        detail: 'Alpha-Arbutin, stable Vitamin C (SAP), and Mulberry Root work synergistically to fade hyperpigmentation and restore clarity.',
      },
      {
        title: 'Hydration & Barrier Repair',
        detail: 'Beta-Glucan, Sodium PCA, and Betaine bind water into the skin without heaviness or clogged pores.',
      },
      {
        title: 'Soothing & Anti-Aging',
        detail: 'Niacinamide, Licorice Root, and Vitamin E calm irritation, refine pores, and soften fine lines.',
      },
    ],
    faqs: [
      {
        question: 'Does HydraGlow feel sticky on oily or combination skin?',
        answer: 'Not at all—its water-light Beta-Glucan base absorbs cleanly within seconds and balances sebum production.',
      },
      {
        question: 'How soon can I see results on dullness and dark spots?',
        answer: 'Most customers notice fresher hydration and glow within 3–5 days, and visible improvement in tan and dark spots over 3–4 weeks of twice-daily use.',
      },
      {
        question: 'Can I layer it under sunscreen and makeup?',
        answer: 'Yes, it layers smoothly without pilling under Radiant Shield SPF 50++++ Cream or daily makeup.',
      },
    ],
    relatedHandles: ['vrksa-day-night-face-wash', 'radiant-shield-spf-50-cream', 'vrksa-tan-defence-system'],
  },
  {
    id: '8962035941631',
    handle: 'radiant-shield-spf-50-cream',
    title: 'Radiant Shield SPF 50++++ Cream',
    shortTitle: 'Radiant Shield SPF 50++++',
    subtitle: 'No-White-Cast Hybrid Moisturizer + UVA/UVB/Blue Light Shield',
    category: 'Skincare',
    concerns: ['sun-protection', 'brightness', 'hydration'],
    sku: 'VRSSPF',
    size: '50 gm',
    price: 999,
    compareAtPrice: 1199,
    badge: 'Save 17%',
    rating: 5.0,
    reviewCount: 5,
    inStock: true,
    images: [
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/7c767215-d34b-4f5c-a522-cf3bec0c1bf2.jpg?v=1773657759',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8513.jpg?v=1773657759',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/2_e98f4f61-9708-40bf-90ac-28c3874cc9bd.jpg?v=1773663981',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/3_2.webp?v=1773663981',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/2_2_c7d11fe7-997b-4510-a6dc-ed2d04e7b384.webp?v=1773663981',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/6_1.webp?v=1773663981',
    ],
    description:
      'Enriched with a harmonious blend of Niacinamide, Ceramides (AP, NP, EOP), Tranexamic Acid, and Licorice Extract, Radiant Shield SPF 50++++ shields your skin from UVA, UVB, blue light, and pollution while doubling as a silky daily moisturizer with zero white cast.',
    benefits: [
      'Broad-spectrum SPF 50 PA++++ defense against UVA, UVB, Blue Light & pollution',
      'Zero white cast—blends seamlessly across all Indian skin tones',
      '2-in-1 daily moisturizer & sunscreen enriched with Ceramides + Squalane',
      'Niacinamide & Tranexamic Acid actively defend against tanning & pigmentation',
      'Breathable, non-greasy finish that won’t clog pores or cause breakouts',
    ],
    keyActives: ['Ceramides (NP, AP, EOP)', 'Niacinamide', 'Tranexamic Acid', 'Centella Asiatica', 'Licorice Extract', 'Hyaluronic Acid'],
    fullIngredients: [
      'Purified Water',
      'Caprylic/Capric Triglyceride',
      'Glycerin',
      'Sodium Hyaluronate',
      'Panthenol',
      'Ethylhexyl Methoxycinnamate',
      'Octisalate',
      'Titanium Dioxide',
      'Octocrylene',
      'Avobenzone',
      'Licorice Extract',
      'Tocopherol (Vitamin E)',
      'Squalane',
      'Ceramide AP',
      'Ceramide NP',
      'Ceramide EOP',
      'Cholesterol',
    ],
    howToUse: [
      'Take two finger-lengths (or a generous pea-sized dot per zone) and dot evenly across face, neck, and ears.',
      'Massage gently in circular motions and pat to melt effortlessly into skin—no white cast.',
      'Apply 15 minutes before sun exposure and reapply every 3–4 hours after swimming or sweating.',
    ],
    effectiveness: [
      {
        title: 'Broad-Spectrum UV & Blue Light Defense',
        detail: 'Synergistic UV filters shield against sunburn, tanning triggers, and screen-induced oxidative stress.',
      },
      {
        title: 'Ceramide Barrier Fortification',
        detail: 'Ceramides NP, AP, EOP, Squalane, and Sodium Hyaluronate lock in moisture and prevent dryness.',
      },
      {
        title: 'Anti-Tan Brightening Care',
        detail: 'Niacinamide, Tranexamic Acid, and Licorice Root inhibit uneven melanin buildup while Centella calms sun-stressed skin.',
      },
    ],
    faqs: [
      {
        question: 'Does it leave a white cast on medium to deep skin tones?',
        answer: 'No. Radiant Shield is engineered to melt invisibly with a soft satin-dewy finish and zero chalky residue.',
      },
      {
        question: 'Do I need a separate moisturizer underneath?',
        answer: 'For normal, combination, or oily skin, Radiant Shield acts as both moisturizer and SPF thanks to Ceramides, Squalane, and Hyaluronic Acid.',
      },
      {
        question: 'Is it safe for acne-prone skin?',
        answer: 'Yes—customers love its breathable, non-comedogenic texture that protects without feeling heavy or breaking out skin.',
      },
    ],
    relatedHandles: ['hydraglow-face-serum', 'vrksa-day-night-face-wash', 'vrksa-tan-defence-system'],
  },
  {
    id: '9501903454463',
    handle: 'vrksa-tan-defence-system',
    title: 'VRKSA Tan Defence System',
    shortTitle: 'Tan Defence System (4-Piece)',
    subtitle: 'Complete Cleanse • Repair • Protect Daily Ritual + Vanity Pouch',
    category: 'Ritual Kits',
    concerns: ['sun-protection', 'brightness', 'hydration'],
    sku: 'VSCRB1',
    size: '3 Full-Size + Pouch',
    price: 2999,
    compareAtPrice: 3397,
    badge: 'Value Bundle',
    rating: 5.0,
    reviewCount: 14,
    inStock: true,
    images: [
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/89610a2f-d26e-48df-8f4f-b843b2dba4a3.png?v=1779452048',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/1_ac27537b-d325-48f0-8ac0-cdeaf09fd160.jpg?v=1748429117',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/WhatsApp_Image_2026-05-20_at_5.36.51_PM.jpg?v=1779451567',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/WhatsApp_Image_2026-05-20_at_5.36.51_PM_1.jpg?v=1779451567',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/combo_website.jpg?v=1748429117',
    ],
    description:
      'A complete daily Tan Defence & Skin Protection routine built around Cleanse • Repair • Protect. Includes Day & Night Facewash (100ml), HydraGlow Face Serum (30ml), Radiant Shield SPF 50++++ (50gm), and a complimentary Premium Vanity Pouch.',
    benefits: [
      '1. Day & Night Facewash (100ml) — clears melanin-laden dead cells, sweat & pollution',
      '2. HydraGlow Face Serum (30ml) — restores glow & targets uneven tan and dark spots',
      '3. Radiant Shield SPF 50++++ (50gm) — shields against UVA, UVB & Blue Light',
      '4. Premium Vanity Pouch — stylish everyday organizer included free',
      'Use code UNLOCK30 in bag for special Tan Defence savings',
    ],
    keyActives: ['Niacinamide', 'Alpha-Arbutin', 'Ceramides', 'Tranexamic Acid', 'Moringa Extract', 'Salicylic Acid'],
    fullIngredients: [
      'Includes full-size VRKSA Day & Night Face Wash (100ml)',
      'Includes full-size HydraGlow Face Serum (30ml)',
      'Includes full-size Radiant Shield SPF 50++++ Cream (50gm)',
      'Includes VRKSA Signature Canvas & Botanical Vanity Pouch',
    ],
    howToUse: [
      'Step 1 (Cleanse): Wash face AM & PM with Day & Night Face Wash to lift pollutants and impurities.',
      'Step 2 (Repair): Press 2–3 drops of HydraGlow Face Serum onto damp skin to brighten and hydrate.',
      'Step 3 (Protect): Finish every morning with Radiant Shield SPF 50++++ Cream before stepping out.',
    ],
    effectiveness: [
      {
        title: 'Cleanse • Repair • Protect Synergy',
        detail: 'Each step amplifies the next—gentle exfoliation preps skin for Alpha-Arbutin absorption, locked in by Ceramide SPF.',
      },
      {
        title: 'All-Season Tan & Dullness Defense',
        detail: 'Designed specifically for harsh UV, commute dust, and screen exposure without heaviness.',
      },
    ],
    faqs: [
      {
        question: 'Can I apply promo code UNLOCK30 on this kit?',
        answer: 'Yes! Apply code UNLOCK30 right inside your shopping bag or checkout for 30% OFF the Tan Defence System.',
      },
      {
        question: 'Is the vanity pouch included free?',
        answer: 'Yes, the Premium VRKSA Vanity Pouch comes complimentary with every Tan Defence System.',
      },
    ],
    relatedHandles: ['start-your-skincare-journey-with-the-vrksa-trial-kit', 'supermint-alum-fresh-toothpaste'],
  },
  {
    id: '9520287514879',
    handle: 'start-your-skincare-journey-with-the-vrksa-trial-kit',
    title: 'VRKSA Discovery Trial Kit',
    shortTitle: 'VRKSA Trial Kit (3-Step)',
    subtitle: 'Travel-Friendly Cleanse, Nourish & Protect Discovery Set',
    category: 'Ritual Kits',
    concerns: ['brightness', 'hydration', 'sun-protection'],
    sku: 'VTRIAL3',
    size: 'Travel Trio',
    price: 299,
    badge: 'Try for ₹299',
    rating: 4.9,
    reviewCount: 12,
    inStock: true,
    images: [
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/Untitled_design.png?v=1780488275',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/Untitled_design_1.png?v=1780488275',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/Untitled_design_2.png?v=1780488274',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/Untitled_design_3.png?v=1780488274',
    ],
    description:
      'Designed to introduce you to the complete VRKSA skincare ritual in a convenient, travel-friendly format. Cleanse, nourish, and protect with our Facewash, HydraGlow Serum, and SPF 50++++.',
    benefits: [
      'Complete 3-step ritual: Facewash + HydraGlow Serum + SPF 50++++',
      'Cabin-bag & weekend-travel friendly sizes',
      'Risk-free way to test compatibility on your skin before upgrading to full sizes',
      'Dermatologically balanced for daily Indian weather',
    ],
    keyActives: ['Alpha-Arbutin', 'Niacinamide', 'Ceramides', 'Moringa Extract', 'Salicylic Acid'],
    fullIngredients: [
      'Mini Day & Night Face Wash',
      'Mini HydraGlow Face Serum',
      'Mini Radiant Shield SPF 50++++ Cream',
    ],
    howToUse: [
      'Morning: Cleanse with Facewash → 2 drops HydraGlow Serum → Radiant Shield SPF 50++++.',
      'Night: Cleanse with Facewash → 2–3 drops HydraGlow Serum to repair overnight.',
    ],
    effectiveness: [
      {
        title: '7–10 Days of Complete Ritual Care',
        detail: 'Experience immediate hydration, zero white cast protection, and smoother skin texture before investing in full sizes.',
      },
    ],
    faqs: [
      {
        question: 'How many days does the ₹299 Trial Kit last?',
        answer: 'It provides 7–10 days of complete morning and evening Cleanse • Repair • Protect care.',
      },
    ],
    relatedHandles: ['vrksa-tan-defence-system', 'hydraglow-face-serum', 'radiant-shield-spf-50-cream'],
  },
  {
    id: '8969563865343',
    handle: 'supermint-alum-fresh-toothpaste',
    title: 'Supermint Alum Fresh Toothpaste',
    shortTitle: 'Supermint Alum Toothpaste',
    subtitle: 'Alum Extract, Nano-Hydroxyapatite, Moringa & Neem Oral Care',
    category: 'Oral Care',
    concerns: ['oral-care'],
    sku: 'VPATP',
    size: '100 gm',
    price: 279.3,
    compareAtPrice: 399,
    badge: 'Save 30%',
    rating: 4.8,
    reviewCount: 9,
    inStock: true,
    images: [
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/82db99cf-35e9-4835-877e-550979dc058f.jpg?v=1773655329',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8486_-_Copy.jpg?v=1773655998',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/12b12d46-fa0f-4b7e-a9bc-7e882eabc660.jpg?v=1773657236',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/1_3cf9fe01-ff34-43a3-a9d2-c68a5c72211d.webp?v=1773663864',
      'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/3_552ae732-7793-409c-9913-46657e9eb8b3.webp?v=1773663864',
    ],
    description:
      'A perfect blend of nature and science combining Alum Extract (Fitkari), Nano-Hydroxyapatite, Moringa, and Neem. Gently cleanses, polishes, remineralizes enamel, and calms gums without any harsh burning sensation.',
    benefits: [
      'Enamel remineralization & sensitivity reduction via Nano-Hydroxyapatite',
      'Antibacterial & gum-soothing protection from Alum (Fitkari), Moringa & Neem',
      'Gentle polishing & stain removal without abrasive harshness',
      'Mild, refreshing Supermint herbal taste suitable for all ages—zero burn',
    ],
    keyActives: ['Nano-Hydroxyapatite', 'Alum Extract (Fitkari)', 'Moringa Extract', 'Neem', 'Calcium Carbonate'],
    fullIngredients: [
      'Purified Water',
      'Calcium Carbonate (Micronized)',
      'Sorbitol',
      'Silica',
      'Glycerin',
      'Nano Hydroxyapatite',
      'Alum Extract',
      'Moringa Extract',
      'Neem Extract',
      'Sodium Benzoate',
      'Cellulose Gum',
      'Citric Acid',
      'Natural Supermint Flavour',
    ],
    howToUse: [
      'Apply a pea-sized amount onto your soft-bristled toothbrush.',
      'Brush gently in circular motions for 2 full minutes.',
      'Spit out excess foam and wait briefly before rinsing so Nano-Hydroxyapatite binds to enamel.',
      'Brush twice daily for lasting freshness and gum health.',
    ],
    effectiveness: [
      {
        title: 'Enamel Strengthening & Sensitivity Relief',
        detail: 'Biomimetic Nano-Hydroxyapatite fills microscopic enamel tubules to strengthen teeth and calm sensitivity.',
      },
      {
        title: 'Traditional Alum & Botanical Gum Care',
        detail: 'Fitkari (Alum), Moringa, and Neem naturally curb odor-causing bacteria and soothe gum irritation.',
      },
    ],
    faqs: [
      {
        question: 'Does it have a strong burning mint sensation?',
        answer: 'No! Customers consistently praise its mild, pleasant herbal-mint flavor that leaves breath fresh all day without stinging.',
      },
      {
        question: 'What does Nano-Hydroxyapatite do?',
        answer: 'It is the same mineral natural tooth enamel is made of, helping remineralize micro-wear and reduce cold/hot sensitivity.',
      },
    ],
    relatedHandles: ['start-your-skincare-journey-with-the-vrksa-trial-kit', 'vrksa-day-night-face-wash'],
  },
];

export const INGREDIENTS: IngredientInfo[] = [
  {
    id: 'niacinamide',
    name: 'Niacinamide (Vitamin B3)',
    botanicalOrScientific: 'Clinical Barrier & Tone Active',
    origin: 'Clinical Active',
    tagline: 'Balances oil, refines pores & strengthens the skin barrier',
    description:
      'A gold-standard multi-tasking vitamin that boosts ceramide synthesis, regulates sebum, calms redness, and visibly evens out stubborn discoloration.',
    benefits: ['Visibly minimizes enlarged pores', 'Reduces post-blemish marks & redness', 'Supports collagen and lipid barrier'],
    foundInHandles: ['hydraglow-face-serum', 'radiant-shield-spf-50-cream'],
  },
  {
    id: 'alpha-arbutin',
    name: 'Alpha-Arbutin',
    botanicalOrScientific: 'Gentle Tyrosinase Inhibitor',
    origin: 'Clinical Active',
    tagline: 'Precision brightening without irritation or bleaching',
    description:
      'Derived to safely target uneven melanin clusters, Alpha-Arbutin works alongside Mulberry and Licorice Root to fade sun tan and dark spots cleanly.',
    benefits: ['Targets stubborn dark spots & tanning', 'Even-toned luminous clarity', 'Gentle enough for morning & night use'],
    foundInHandles: ['hydraglow-face-serum'],
  },
  {
    id: 'ceramides',
    name: 'Ceramides (NP, AP, EOP)',
    botanicalOrScientific: 'Biomimetic Skin-Identical Lipids',
    origin: 'Clinical Active',
    tagline: 'Rebuilds your moisture seal under sun & pollution stress',
    description:
      'Our skin barrier is 50% ceramides. Adding triple-ceramide complexes alongside Squalane and Cholesterol keeps skin supple and shielded from urban dryness.',
    benefits: ['Prevents moisture loss throughout the day', 'Soothes sun-stressed or reactive skin', 'Eliminates tight, chalky sunscreen feel'],
    foundInHandles: ['radiant-shield-spf-50-cream'],
  },
  {
    id: 'tranexamic-acid',
    name: 'Tranexamic Acid',
    botanicalOrScientific: 'Pigmentation Pathway Blocker',
    origin: 'Clinical Active',
    tagline: 'Stops UV-triggered dark patches before they surface',
    description:
      'Paired directly inside Radiant Shield SPF 50++++, Tranexamic Acid works proactively under UV exposure to prevent stubborn melasma and tanning.',
    benefits: ['Inhibits UV-triggered melanin signaling', 'Brightens uneven patches', 'Synergizes with Niacinamide & Licorice'],
    foundInHandles: ['radiant-shield-spf-50-cream'],
  },
  {
    id: 'moringa',
    name: 'Moringa Extract',
    botanicalOrScientific: 'Moringa Oleifera',
    origin: 'Botanical',
    tagline: 'Dense botanical antioxidants against urban pollution',
    description:
      'Rich in Vitamins A, C, and E plus amino acids, Indian Moringa neutralizes free radicals from dust, smog, and UV stress while calming gums and skin.',
    benefits: ['Protects against urban oxidative stress', 'Supports firmer, calm skin vitality', 'Nurtures healthy gum tissue in oral care'],
    foundInHandles: ['vrksa-day-night-face-wash', 'supermint-alum-fresh-toothpaste'],
  },
  {
    id: 'licorice',
    name: 'Licorice & Mulberry Root',
    botanicalOrScientific: 'Glycyrrhiza Glabra & Morus Alba',
    origin: 'Botanical',
    tagline: 'Centuries-old botanical brighteners & redness calmers',
    description:
      'Root extracts prized in Ayurvedic tradition for calming inflammation while naturally brightening uneven complexion and sun dullness.',
    benefits: ['Calms reactive redness & sun irritation', 'Naturally illuminates dull skin', 'Enhances Alpha-Arbutin brightening'],
    foundInHandles: ['hydraglow-face-serum', 'radiant-shield-spf-50-cream'],
  },
  {
    id: 'alum',
    name: 'Alum Extract (Fitkari)',
    botanicalOrScientific: 'Traditional Mineral Astringent',
    origin: 'Mineral',
    tagline: 'Nature’s forgotten purifier for gums & mouth ulcers',
    description:
      'Trusted across Indian households for generations, purified Alum tightens and tones delicate gum tissue while naturally curbing odor-causing bacteria.',
    benefits: ['Soothes mouth ulcers & gum discomfort', 'Natural antibacterial oral hygiene', 'Long-lasting clean breath without sting'],
    foundInHandles: ['supermint-alum-fresh-toothpaste'],
  },
  {
    id: 'nano-ha',
    name: 'Nano-Hydroxyapatite',
    botanicalOrScientific: 'Biomimetic Enamel Mineral',
    origin: 'Clinical Active',
    tagline: 'Rebuilds microscopic enamel wear & eases sensitivity',
    description:
      'Comprising 97% of natural tooth enamel, nano-hydroxyapatite gently fills microscopic fissures for smoother, whiter, less sensitive teeth.',
    benefits: ['Remineralizes weakened tooth enamel', 'Reduces hot & cold sensitivity', 'Smooths surface for natural shine'],
    foundInHandles: ['supermint-alum-fresh-toothpaste'],
  },
];

export const REVIEWS: ProductReview[] = [
  {
    id: 'r1',
    author: 'Sagar S.',
    rating: 5,
    title: 'Totally Loveable — Lightweight & Non-Sticky!',
    body: 'Honestly, this serum feels totally different from other brands I’ve tried. It is lightweight, non-sticky, absorbs quickly, and has a really pleasant fragrance. After using it regularly, my skin feels fresh, soft and helped improve my tan and dullness. Purchased it again!',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Combination Skin',
    productHandle: 'hydraglow-face-serum',
    productTitle: 'HydraGlow Face Serum',
  },
  {
    id: 'r2',
    author: 'Kuhu',
    rating: 5,
    title: 'No white cast & glowing finish with the serum',
    body: 'Awesome sunscreen which has UVA and UVB protection. It has moisturizer along with it and doesn’t give white cast… it gives shining cheeks if applied with its serum.',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Normal to Dry',
    productHandle: 'radiant-shield-spf-50-cream',
    productTitle: 'Radiant Shield SPF 50++++ Cream',
  },
  {
    id: 'r3',
    author: 'Meheeka Agrawal',
    rating: 5,
    title: 'Best pampering ritual — never strips my skin',
    body: 'This face wash feels like a mini pamper session every time I use it. It’s super gentle, doesn’t strip my skin, and leaves it feeling soft, calm and refreshed. Definitely worth the money!',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Sensitive Skin',
    productHandle: 'vrksa-day-night-face-wash',
    productTitle: 'VRKSA Day & Night Face Wash',
  },
  {
    id: 'r4',
    author: 'Aarav K.',
    rating: 5,
    title: 'Finally a daily SPF that isn’t greasy',
    body: 'I’ve never been a fan of heavy sunscreens, but this SPF is a game changer. It’s lightweight, absorbs quickly, and doesn’t leave that greasy feeling. My skin feels protected all day!',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Oily Skin',
    productHandle: 'radiant-shield-spf-50-cream',
    productTitle: 'Radiant Shield SPF 50++++ Cream',
  },
  {
    id: 'r5',
    author: 'Pragati Bansal',
    rating: 5,
    title: 'Quick absorb & visible glow',
    body: 'I have been using it for a few weeks and have felt a visible difference in my skin. I apply VRKSA face serum after washing my face twice a day. It gets absorbed quickly and gives a real glow.',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Combination Skin',
    productHandle: 'hydraglow-face-serum',
    productTitle: 'HydraGlow Face Serum',
  },
  {
    id: 'r6',
    author: 'Sanya M.',
    rating: 5,
    title: 'Zero breakouts & invisible feel',
    body: 'I’ve tried so many sunscreens, but this one truly stands out. It feels like I’m not even wearing sunscreen, yet my skin stays protected all day. Plus, it doesn’t break me out like others.',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Acne-Prone',
    productHandle: 'radiant-shield-spf-50-cream',
    productTitle: 'Radiant Shield SPF 50++++ Cream',
  },
  {
    id: 'r7',
    author: 'Adwikaa',
    rating: 5,
    title: 'Silky mini-spa face wash',
    body: 'The texture is silky, the scent is soothing, and it leaves my skin feeling incredibly clean, hydrated and brighter. Totally worth it if you want to pamper your skin.',
    verified: true,
    date: 'Verified Buyer',
    skinType: 'Dry Skin',
    productHandle: 'vrksa-day-night-face-wash',
    productTitle: 'VRKSA Day & Night Face Wash',
  },
  {
    id: 'r8',
    author: 'Liza',
    rating: 5,
    title: 'Gentle herbal taste, zero burning',
    body: 'Mild herbal taste and leaves the mouth fresh after brushing without causing any burning sensation. Feels safe and refreshing for daily family oral care.',
    verified: true,
    date: 'Verified Buyer',
    productHandle: 'supermint-alum-fresh-toothpaste',
    productTitle: 'Supermint Alum Fresh Toothpaste',
  },
  {
    id: 'r9',
    author: 'Vivek',
    rating: 5,
    title: 'One-point solution for skin & oral care',
    body: 'I have used all the products of VRKSA and got very effective results in my skin. Now I have a simple one-point solution for my skin and oral care.',
    verified: true,
    date: 'Verified Buyer',
    productHandle: 'vrksa-tan-defence-system',
    productTitle: 'VRKSA Tan Defence System',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'vrksa-facewash-for-dry-skin',
    title: 'From Vata to Vrksa: Balancing Your Doshas With Botanical Care',
    date: 'May 30, 2025',
    readTime: '4 min read',
    category: 'Botanical Wisdom',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/articles/5th_blog.jpg?v=1748586590',
    excerpt:
      'Every skin type has its own rhythm—some need deep barrier hydration, others gentle pore renewal. Discover how pH-balanced botanicals nourish skin.',
    content: [
      'In Ayurvedic wisdom, Vata-dominant or dry-leaning skin loses moisture rapidly under air conditioning, hard water, and harsh foaming surfactants.',
      'Traditional soap-based cleansers strip away your protective acid mantle, triggering rebound oiliness or flaky tightness within minutes of drying your face.',
      'VRKSA Day & Night Face Wash pairs mild coconut-derived cleansers with Avocado Extract, Allantoin, and Moringa antioxidants—leaving skin supple after every wash.',
    ],
    recommendedHandles: ['vrksa-day-night-face-wash', 'hydraglow-face-serum'],
  },
  {
    slug: 'anti-wrinkle-serum-skin-care',
    title: 'Wrinkle-Free the Natural Way: An Anti-Wrinkle Serum with a Greener Mission',
    date: 'May 18, 2025',
    readTime: '5 min read',
    category: 'Ingredient Science',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/articles/4th_blog.jpg?v=1747546767',
    excerpt:
      'How merging centuries-old herbal extracts like Mulberry & Licorice with modern Beta-Glucan, Niacinamide & Alpha-Arbutin softens fine lines and restores glow.',
    content: [
      'Premature fine lines rarely happen from age alone—daily UV exposure, dehydration, and micro-inflammation silently degrade skin elasticity.',
      'Instead of aggressive peels that compromise your barrier, HydraGlow combines soothing Beta-Glucan and Vitamin E with Niacinamide and Alpha-Arbutin for steady, radiant resilience.',
      'Used twice daily on damp skin before Radiant Shield SPF 50++++, it locks in bounce while fading uneven sun tone.',
    ],
    recommendedHandles: ['hydraglow-face-serum', 'radiant-shield-spf-50-cream'],
  },
  {
    slug: 'facewash-for-dry-skin-natural-hydration-vrksa',
    title: 'Deep Hydration for Dry Skin: A Facewash That Replenishes You and the Earth',
    date: 'May 18, 2025',
    readTime: '4 min read',
    category: 'Daily Rituals',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/articles/3rd_blog_32013a06-4e73-42dd-860d-8be7b7ca93bd.jpg?v=1747545381',
    excerpt:
      'Dry skin needs more than seasonal moisturizer—it starts at step one. Learn why your cleanser determines how well your serum absorbs.',
    content: [
      'If your cheeks feel tight right after washing, your cleanser is stripping lipids faster than your serum can replace them.',
      'By keeping the skin barrier calm and slightly damp with gentle humectants like Glycerin and Sodium Lactate, active serums penetrate more uniformly.',
      'Plus, our clean, pH-balanced botanical formulations keep your barrier calm and resilient every day.',
    ],
    recommendedHandles: ['vrksa-day-night-face-wash', 'start-your-skincare-journey-with-the-vrksa-trial-kit'],
  },
  {
    slug: 'alum-toothpaste-for-mouth-ulcers-oral-hygiene',
    title: 'Fitkari (Alum) for Mouth Ulcers and Oral Hygiene – Nature’s Forgotten Healer',
    date: 'May 17, 2025',
    readTime: '4 min read',
    category: 'Oral Wellness',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/articles/2nd_blog.jpg?v=1747506398',
    excerpt:
      'Across Indian households, Fitkari (alum) has long been trusted for soothing oral tissue. See how we paired it with Nano-Hydroxyapatite for modern enamel care.',
    content: [
      'Long before synthetic triclosan and fiery mint alcohols, Fitkari (purified alum) was an essential mineral remedy for calming gum inflammation and mouth soreness.',
      'In Supermint Alum Fresh Toothpaste, we balanced Alum Extract with Moringa, Neem, and enamel-rebuilding Nano-Hydroxyapatite—delivering clinical protection with zero harsh burn.',
    ],
    recommendedHandles: ['supermint-alum-fresh-toothpaste'],
  },
  {
    slug: 'alum-toothpaste-mouth-ulcers-remedy',
    title: 'Natural Mouth Ulcer Remedies That Work – Backed by Science & Tradition',
    date: 'May 8, 2025',
    readTime: '4 min read',
    category: 'Oral Wellness',
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/articles/1st_blog.jpg?v=1747504573',
    excerpt:
      'Uncover proven home remedies against mouth ulcers with roots in Ayurvedic wisdom and modern oral science—and learn gentle ways to prevent soreness with VRKSA.',
    content: [
      'Recurring mouth ulcers and tender gums are often aggravated by harsh foaming agents and overly fiery synthetic toothpastes.',
      'Combining soothing Alum Extract (Fitkari) with Neem, Moringa, and Nano-Hydroxyapatite cleanses gently while maintaining natural oral balance.',
    ],
    recommendedHandles: ['supermint-alum-fresh-toothpaste'],
  },
];

export const VRKSA_POLICIES: PolicyDocument[] = [
  {
    id: 'shipping',
    title: 'Shipping Policy',
    eyebrow: 'Pan-India Dispatch',
    subtitle: 'Free shipping across India with reliable tracking from order confirmation to doorstep delivery.',
    effectiveNote: 'All orders ship free across India • Processed within 2 business days',
    sections: [
      {
        heading: '1. Shipping Locations',
        paragraphs: [
          'We deliver across India. For international shipping inquiries, please contact our customer support team at care@vrksa.in before placing your order.',
        ],
      },
      {
        heading: '2. Shipping Charges',
        paragraphs: ['Shipping is completely free on all orders across India — no minimum order value required.'],
      },
      {
        heading: '3. Delivery Timeframes',
        paragraphs: [
          'Orders are processed within 2 business days after payment or Cash on Delivery (COD) confirmation.',
          'Standard delivery times are 3–7 business days within India. For international orders, delivery may take 20–25 business days.',
          'Delivery times may vary depending on the destination and external factors such as public holidays, weather, or logistical disruptions.',
        ],
      },
      {
        heading: '4. Order Tracking',
        paragraphs: [
          'Once your order is dispatched, you will receive a confirmation email or SMS with a tracking number so you can monitor your delivery status in real time.',
        ],
      },
      {
        heading: '5. Delayed or Lost Shipments',
        paragraphs: [
          'If your order is delayed beyond the expected window or appears lost in transit, please reach out to us at care@vrksa.in. Our team will promptly coordinate with the courier partner to track or resolve the issue.',
        ],
      },
      {
        heading: '6. Undeliverable Packages',
        paragraphs: [
          'If a package is returned to us due to an incorrect or incomplete shipping address, or repeated refusal to accept delivery, we may charge additional fees for re-shipping the package.',
        ],
      },
      {
        heading: '7. Contact Us',
        paragraphs: ['For any shipping-related inquiries, please email us at care@vrksa.in or call +91 86514 13100.'],
      },
    ],
  },
  {
    id: 'refund',
    title: 'Refund & Return Policy',
    eyebrow: 'Customer Care Guarantee',
    subtitle: 'Simple, transparent returns within 3 days of delivery and dedicated replacement support for damaged parcels.',
    effectiveNote: '3-day return eligibility • 7–10 business day refund processing',
    sections: [
      {
        heading: '1. Eligibility for Returns',
        paragraphs: ['At VRKSA, we strive to ensure your complete satisfaction with every purchase.'],
        bullets: [
          'Products can be returned within 3 days of delivery.',
          'Items must be unused, unwashed, and in their original packaging with all seals and tags intact.',
          'Certain specialty items, such as artworks, are non-returnable unless they arrive damaged or defective.',
        ],
      },
      {
        heading: '2. How to Initiate a Return',
        paragraphs: [
          'To start a return, contact our support team at care@vrksa.in with your order details and the reason for your return.',
          'Once your return request is approved, we will provide you with step-by-step pickup or return shipping instructions and the return address.',
        ],
      },
      {
        heading: '3. Refund Process',
        paragraphs: [
          'Refunds are initiated immediately once the returned item is received and inspected by our quality team.',
          'Approved refunds are processed to your original payment method within 7–10 business days.',
          'For Cash on Delivery (COD) orders, refunds are issued either as VRKSA store credit or via direct bank transfer.',
        ],
      },
      {
        heading: '4. Exchanges',
        paragraphs: [
          'Exchanges are subject to product availability. If the desired replacement item is unavailable, a full refund will be issued promptly.',
        ],
      },
      {
        heading: '5. Damaged or Defective Items',
        paragraphs: [
          'If you receive a damaged, leaked, or defective item, please contact us immediately at care@vrksa.in with clear photos of the parcel and product. We will arrange a free replacement or full refund at no extra cost.',
        ],
      },
      {
        heading: '6. Shipping Costs for Returns',
        paragraphs: [
          'The customer is responsible for return shipping costs unless the product arrived defective, damaged, or incorrect.',
          'For approved returns involving defective or wrong items, a prepaid return pickup or label will be issued.',
        ],
      },
      {
        heading: '7. Contact Us',
        paragraphs: ['If you have any questions about our return and refund policy, please reach out to us at care@vrksa.in.'],
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    eyebrow: 'Data Stewardship',
    subtitle: 'How VRKSA collects, uses, protects, and respects your personal information when you shop with us.',
    effectiveNote: 'Your data is never sold • Used solely to fulfill orders & enhance care',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: ['By visiting our website or using our services, you agree to the practices described in this Privacy Policy.'],
        bullets: [
          'Personal Information: Your name, email address, mailing/shipping address, phone number, payment details, and order history provided during checkout or registration.',
          'Usage Data: Technical information on how our site is accessed and used, including IP address, browser type, pages visited, and session duration.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: ['We use collected information strictly to serve you better:'],
        bullets: [
          'Order Fulfillment: To process payments, dispatch orders, send tracking notifications, and provide responsive customer care.',
          'Improvement of Services: To analyze browsing trends, optimize site usability, and refine our product formulations and offerings.',
          'Marketing and Promotions: To share new launches, skincare guides, and Beauty Fan Club offers—you may opt out at any time.',
          'Legal Compliance: To comply with applicable Indian regulations, resolve disputes, and enforce our store policies.',
        ],
      },
      {
        heading: '3. Sharing of Information',
        paragraphs: ['VRKSA never sells your personal information to third parties. Data may be shared strictly with:'],
        bullets: [
          'Trusted Service Providers: Verified payment gateways, courier/logistics partners, analytics tools, and store security providers.',
          'Business Transfers: In the event of a merger, acquisition, or asset transfer, customer data may transfer under equivalent privacy protections.',
          'Legal Requirements: When disclosure is required by law or valid legal process.',
        ],
      },
      {
        heading: '4. Security of Your Information',
        paragraphs: [
          'We implement industry-standard encryption and security safeguards to protect your personal details during checkout and storage. While we take every precaution to protect your data, no electronic transmission over the internet can be guaranteed 100% secure.',
        ],
      },
      {
        heading: '5. Your Rights and Choices',
        paragraphs: ['You stay in control of your personal details at all times:'],
        bullets: [
          'Access & Correction: Request access to your stored details or ask us to correct inaccuracies.',
          'Data Deletion: Request deletion of your personal information, subject to mandatory tax/legal record-keeping.',
          'Opt-Out: Unsubscribe from promotional emails anytime via the link in any email or by writing to us.',
        ],
      },
      {
        heading: '6. Third-Party Links',
        paragraphs: [
          'Our website may include links to external websites or partner services. VRKSA is not responsible for the privacy practices or content of third-party websites, and we encourage reviewing their privacy policies.',
        ],
      },
      {
        heading: '7. Changes to This Privacy Policy',
        paragraphs: [
          'We may update this Privacy Policy periodically to reflect operational or regulatory updates. Continued use of the website after updates are posted signifies acceptance of the revised policy.',
        ],
      },
      {
        heading: '8. Contact Us',
        paragraphs: ['If you have any questions about this Privacy Policy or your personal data, please contact us at care@vrksa.in.'],
      },
    ],
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    eyebrow: 'Store Guidelines',
    subtitle: 'Clear terms governing orders, pricing, payments, intellectual property, and responsible use of VRKSA.',
    effectiveNote: 'Operated by VRKSA • Governed by the laws of India',
    sections: [
      {
        heading: '1. General Information',
        paragraphs: [
          'This website is operated by VRKSA. Throughout the site, the terms “we,” “us,” and “our” refer to VRKSA.',
          'By visiting our website or purchasing products from us, you agree to be bound by these Terms of Service, including all additional store policies referenced herein.',
        ],
      },
      {
        heading: '2. Eligibility',
        paragraphs: [
          'You must be at least 18 years of age, or use the site under the supervision and consent of a parent or legal guardian, to place orders on VRKSA.',
          'You represent that all contact, shipping, and payment details provided during checkout or account creation are accurate and complete.',
        ],
      },
      {
        heading: '3. Product Information',
        paragraphs: [
          'We take great care to ensure all product descriptions, ingredient lists, imagery, and prices are accurate; however, minor variations or typographical errors may occasionally occur.',
          'All formulations displayed on the website are subject to availability, and we reserve the right to limit quantities or discontinue any product without prior notice.',
        ],
      },
      {
        heading: '4. Pricing and Payments',
        paragraphs: [
          'All prices listed on our website are in Indian Rupees (INR) and inclusive of applicable taxes unless stated otherwise.',
          'We reserve the right to update product pricing or promotional offers at any time without prior notice.',
          'Payment must be completed when placing an online order (or upon delivery for eligible COD orders). Accepted payment methods include UPI, credit cards, debit cards, NetBanking, digital wallets, and Cash on Delivery (COD).',
        ],
      },
      {
        heading: '5. Order Acceptance & Cancellation',
        paragraphs: [
          'An order is considered accepted only after you receive an order confirmation via email or SMS from VRKSA.',
          'We reserve the right to cancel or refuse any order in the event of pricing errors, stock unavailability, unserviceable pin codes, or suspected fraudulent activity.',
          'Cancellations are handled in accordance with our Return & Refund Policy before dispatch.',
        ],
      },
      {
        heading: '6. Shipping & Delivery',
        paragraphs: [
          'Shipping timelines, free pan-India shipping coverage, and tracking processes are detailed in our Shipping Policy.',
          'VRKSA is not liable for transit delays caused by unforeseen external events such as natural disruptions, regional restrictions, or courier logistics delays.',
        ],
      },
      {
        heading: '7. Returns & Refunds',
        paragraphs: [
          'Eligibility criteria and refund timelines are outlined in our Refund & Return Policy.',
          'Final-sale, opened personal care items, or customized products may not qualify for return unless received damaged or defective.',
        ],
      },
      {
        heading: '8. Intellectual Property',
        paragraphs: [
          'All website content—including brand marks, product names, botanical copy, photography, graphics, and layouts—is the exclusive intellectual property of VRKSA.',
          'No portion of this website may be reproduced, copied, sold, or exploited commercially without prior written consent from VRKSA.',
        ],
      },
      {
        heading: '9. User Conduct',
        paragraphs: ['By using the VRKSA website, you agree not to:'],
        bullets: [
          'Violate any applicable Indian or international laws or regulations.',
          'Transmit viruses, malware, automated scraping scripts, or harmful code.',
          'Use website materials or offers for unauthorized commercial reselling.',
          'Engage in fraudulent transactions or impersonate another individual.',
        ],
      },
      {
        heading: '10. Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by law, VRKSA shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products.',
          'Always perform a patch test before introducing any new topical skincare formulation into your daily routine.',
        ],
      },
      {
        heading: '11. Indemnification',
        paragraphs: [
          'You agree to indemnify and hold VRKSA and its team harmless from any claims, liabilities, losses, or expenses arising from your breach of these Terms of Service or misuse of the website.',
        ],
      },
      {
        heading: '12. Governing Law',
        paragraphs: [
          'These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising hereunder shall be subject to the exclusive jurisdiction of competent courts in India.',
        ],
      },
      {
        heading: '13. Changes to Terms',
        paragraphs: [
          'VRKSA reserves the right to update or modify these Terms of Service at any time. Updates take effect immediately upon posting on this page.',
        ],
      },
      {
        heading: '14. Contact Us',
        paragraphs: ['Questions regarding these Terms of Service may be sent to care@vrksa.in or +91 86514 13100.'],
      },
    ],
  },
];

export const COMMUNITY_GALLERY = [
  {
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8595_-_Copy.jpg?v=1773659033',
    caption: 'Morning cleanse ritual with Day & Night Face Wash',
    tag: '#BeYouByVRKSA',
  },
  {
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8577_-_Copy.jpg?v=1773664097',
    caption: '2 drops of HydraGlow for glass-skin hydration',
    tag: '#CleanBotanicalGlow',
  },
  {
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8513.jpg?v=1773657759',
    caption: 'Zero white cast SPF 50++++ before stepping out',
    tag: '#ConfidenceMeetsCare',
  },
  {
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/IMG_8486_-_Copy.jpg?v=1773655998',
    caption: 'Alum & Nano-Hydroxyapatite daily oral care',
    tag: '#VrksaCares',
  },
  {
    image: 'https://cdn.shopify.com/s/files/1/0732/8546/8415/files/1_ac27537b-d325-48f0-8ac0-cdeaf09fd160.jpg?v=1748429117',
    caption: 'The Tan Defence System + Vanity Pouch',
    tag: '#CleanseRepairProtect',
  },
];
