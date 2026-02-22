// types/home-sections.ts

import { Product } from "./product";
// Base SectionItem
export interface SectionItem {
  id: string;
  order: number;
  imageUrl: string;
  linkUrl?: string;
  title?: string;
  description?: string;
  altText?: string;
  config?: Record<string, any>;
}

export interface ProductSliderItem extends SectionItem {
  product: Product;
}


// Section types mapping
export interface SliderSection extends HomeSection<SectionItem> {
  type: 'slider';
  config: SliderConfig;
}

export interface ImageGridSection extends HomeSection<SectionItem> {
  type: 'image_grid';
  config: ImageGridConfig;
}

export interface BannerSection extends HomeSection<SectionItem> {
  type: 'banner';
  config: BannerConfig;
}

export interface ProductSliderSection extends HomeSection<ProductSliderItem> {
  type: 'product_slider';
  config: ProductSliderConfig;
}

// Union type of all possible sections
export type AnyHomeSection =
  | SliderSection
  | ImageGridSection
  | BannerSection
  | ProductSliderSection;

// Generic HomeSection
export interface HomeSection<T = SectionItem> {
  id: string;
  type: string;
  order: number;
  title?: string;
  subtitle?: string;
  linkUrl?: string;
  linkText?: string;
  config: Record<string, any>;
  items: T[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// API response types
export interface HomeSectionsResponse {
  sections: AnyHomeSection[];
  total: number;
}

export interface HomeSectionResponse<T = SectionItem> {
  section: HomeSection<T>;
}

// Config types
export interface SliderConfig {
  autoplay: boolean;
  interval: number;
  showArrows: boolean;
  showDots: boolean;
  height?: string;
}

export interface ImageGridConfig {
  columns: number;
  gap: number | string;
  aspectRatio?: string;
}

export interface BannerConfig {
  height: string;
  fullWidth: boolean;
  overlay?: boolean;
  overlayOpacity?: number;
}

export interface ProductSliderConfig {
  productsPerView: number;
  autoplay: boolean;
  showArrows: boolean;
  showDots: boolean;
  categoryId?: string;
  vendorId?: string;
  featured?: boolean;
}
