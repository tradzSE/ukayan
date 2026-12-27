export type Condition = 'Like New' | 'Excellent' | 'Good' | 'Vintage Distressed';

export type AvailabilityStatus = 'In Stock' | 'Sold Out' | 'Reserved';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size';

export type CollectionSlug =
  | 'sportswear'
  | 'streetwear'
  | 'vintage-finds'
  | 'everyday-wear'
  | 'graphic-tees';

export type ClothingType =
  | 'Outerwear'
  | 'Hoodies & Sweatshirts'
  | 'T-Shirts'
  | 'Bottoms'
  | 'Knitwear'
  | 'Shirts';

export interface ProductMeasurements {
  chest?: string;
  length?: string;
  shoulders?: string;
  waist?: string;
  inseam?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  collection: CollectionSlug;
  clothingType: ClothingType;
  price: number; // PHP (₱)
  originalPrice?: number; // PHP (₱), verified retail reference
  size: Size;
  condition: Condition;
  conditionNote: string;
  availability: AvailabilityStatus;
  images: string[];
  description: string;
  details: string[];
  measurements: ProductMeasurements;
  isNewArrival: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  shortDescription: string;
  editorialNote: string;
  image: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface SiteConfig {
  announcementText: string;
  announcementEnabled: boolean;
  messengerHandle: string;
  heroImage: string;
  heroTitle: string;
  heroQuote: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroCtaLink: string;
  editorialImage: string;
  editorialQuote: string;
  editorialBody: string;
  editorialCtaLabel: string;
}
