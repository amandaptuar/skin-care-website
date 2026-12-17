export type PolicyId = 'shipping' | 'refund' | 'privacy' | 'terms';

export interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyDocument {
  id: PolicyId;
  title: string;
  eyebrow: string;
  subtitle: string;
  effectiveNote: string;
  sections: PolicySection[];
}

export type RouteView =
  | { name: 'home' }
  | { name: 'shop'; concern?: string }
  | { name: 'product'; handle: string }
  | { name: 'ritual' }
  | { name: 'cares' }
  | { name: 'about' }
  | { name: 'journal'; slug?: string }
  | { name: 'contact' }
  | { name: 'policy'; id: PolicyId };

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  date: string;
  skinType?: string;
  productHandle: string;
  productTitle: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: 'Skincare' | 'Oral Care' | 'Ritual Kits';
  concerns: string[];
  sku: string;
  size: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  benefits: string[];
  keyActives: string[];
  fullIngredients: string[];
  howToUse: string[];
  effectiveness: { title: string; detail: string }[];
  faqs: ProductFAQ[];
  relatedHandles: string[];
  inStock: boolean;
}

export interface IngredientInfo {
  id: string;
  name: string;
  botanicalOrScientific: string;
  origin: 'Botanical' | 'Clinical Active' | 'Mineral';
  tagline: string;
  description: string;
  benefits: string[];
  foundInHandles: string[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  excerpt: string;
  content: string[];
  recommendedHandles: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
