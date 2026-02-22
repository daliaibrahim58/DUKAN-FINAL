// Common field types
export interface MultiLanguageFieldType {
  en: string;
  ar: string;
}

// Variant related types
export interface VariantValue {
  id: string; // Changed from _id to id to match API response
  name: string;
  slug: string;
  value: string;
  colorCode?: string;
  isAvailable: boolean;
}

export interface VariantType {
  id: string; // Changed from _id to id to match API response
  name: string;
  slug: string;
  values: VariantValue[];
}

export interface VariantCombination {
  variantTypeId: string;
  variantValueId: string;
}

export interface SelectedVariantType {
  typeId: string;
  selectedValueIds: string[];
}

// Product Variant types
export interface ProductVariant {
  id: string; // Changed from _id to id to match API response
  variantCombination: VariantCombination[];
  sku: string;
  price: number;
  comparePrice?: number;
  costPrice?: number;
  inventory?: number;
  barcode?: string;
}

// Image types
export interface ProductImage {
  id: string;
  file?: File;
  url: string;
  name: string;
  size?: number;
  type?: string;
}

// Product Form types
export interface ProductFormData {
  name: MultiLanguageFieldType;
  description?: MultiLanguageFieldType;
  vendorId: string;
  categoryId: string;
  brandId?: string;
  basePrice: number;
  comparePrice?: number;
  costPrice?: number;
  images: ProductImage[];
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  hasVariants: boolean;
  variantTypes?: string[];
  variants?: ProductVariant[];
}

// DTO types for API communication
export interface CreateProductWithVariantsDto {
  name: MultiLanguageFieldType;
  description?: MultiLanguageFieldType;
  vendorId: string;
  categoryId: string;
  brandId?: string;
  basePrice: number;
  comparePrice?: number;
  costPrice?: number;
  images: File[];
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  hasVariants: boolean;
  variantTypes?: string[];
  variants?: ProductVariantDto[];
}

export interface ProductVariantDto {
  barcode?: string;
  price: number;
  comparePrice?: number;
  costPrice?: number;
  inventory?: number;
  variantCombination: VariantCombinationDto[];
  image?: File;
}

export interface VariantCombinationDto {
  variantTypeId: string;
  variantValueId: string;
}

// API Response types
export interface ProductsResponse {
  data: {
    products: Product[];
  };
  total: number;
  page: number;
  limit: number;
}

export interface SingleProductResponse {
  data: Product;
}

// Product Filter params
export interface GetProductsParams {
  search?: string;
  categoryId?: string;
  vendor?: string;
  page?: number;
  limit?: number;
  sort?: string;
  sortBy?: string;
  brand?: string;
  locale?: string;
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  rating?: number;
}
export interface VariantAvailability {
  [key: string]: boolean;
}

// Core Product type (should match your backend model)

export interface Product {
  id: string;
  name: MultiLanguageFieldType;
  slug: string;
  description?: MultiLanguageFieldType;
  sku?: string;
  images: ProductImage[]; // Updated to handle both string URLs and ProductImage objects
  vendorId: string;
  categoryId: string;
  brandId?: string;
  basePrice: number;
  comparePrice?: number;
  costPrice?: number;
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  hasVariants: boolean;
  variantTypes?: VariantType[];
  createdAt: string;
  updatedAt: string;
  // New fields from with-variants API
  category?: any;
  vendor?: any;
  brand?: any;
  pricing?: {
    basePrice: number;
    comparePrice: number;
    minPrice: number;
    maxPrice: number;
    discountPercentage: number;
    hasMultiplePrices: boolean;
    currency: string;
  };
  inventory?: {
    totalStock: number;
    stockStatus: string;
    trackInventory: boolean;
  };
  variants?: {
    hasVariants: boolean;
    variantCount: number;
    variantTypes: VariantType[];
    variantsList: ProductVariantWithDetails[];
  };
  seo?: any;
  appliedOffers?: {
    id: string;
    name: {
      en: string;
      ar: string;
    };
    discountPercentage: number;
  }[];
  status: string;
  isFeatured: boolean;
  productType?: string; // Normal, Fragile, etc.
}

// New interface for variant details from the API
export interface ProductVariantWithDetails {
  id: string; // Changed from _id to id to match API response
  sku: string;
  barcode?: string;
  price: number;
  comparePrice?: number;
  inventory: number;
  stockStatus: string;
  discountPercentage: number;
  isOnSale: boolean;
  combination: VariantCombinationDetail[];
  images: string[];
}

export interface VariantCombinationDetail {
  type: {
    id: string; // Changed from _id to id to match API response
    name: string;
    slug: string;
  };
  value: {
    id: string; // Changed from _id to id to match API response
    value: string;
    slug: string;
    colorCode?: string;
    isAvailable: boolean;
  };
}

export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  basePrice: number;
  comparePrice?: number;
  images: string[];
  description?: string;
  hasVariants: boolean;
  rating?: number;
  reviewCount?: number;
  sku: string;
}

// Custom interface for review product step (vendor form)
export interface ReviewProductFormData {
  name: {
    en: string;
    ar: string;
  };
  description?: {
    en: string;
    ar: string;
  };
  vendorId: string;
  categoryId: string;
  brandId?: string;
  basePrice: number;
  comparePrice?: number;
  costPrice?: number;
  images: Array<{
    id: string;
    file: File; // Make file required to match ProductImage interface
    url: string;
    name: string;
    size?: number;
    type?: string;
  }>;
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  hasVariants: boolean;
  variantTypes?: string[];
  variants?: Array<{
    id: string;
    variantCombination: Array<{
      variantTypeId: string;
      variantValueId: string;
    }>;
    sku: string;
    price: number;
    comparePrice?: number;
    costPrice?: number;
    inventory?: number;
    barcode?: string;
  }>;
}

// Custom interface for variant management step (vendor form)
export interface VariantManagementFormData {
  name: {
    en: string;
    ar: string;
  };
  description?: {
    en: string;
    ar: string;
  };
  vendorId: string;
  categoryId: string;
  brandId?: string;
  basePrice: number;
  comparePrice?: number;
  costPrice?: number;
  images: Array<{
    id: string;
    file: File;
    url: string;
    name: string;
    size?: number;
    type?: string;
  }>;
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  hasVariants: boolean;
  variantTypes?: string[];
  variants?: Array<{
    _id: string; // Keep _id for this component to match existing logic
    variantCombination: Array<{
      variantTypeId: string;
      variantValueId: string;
    }>;
    sku: string;
    price: number;
    comparePrice?: number;
    costPrice?: number;
    inventory?: number;
    barcode?: string;
  }>;
}

// Custom interface for variant types in variant management
export interface VariantManagementType {
  _id: string; // Keep _id for this component to match existing logic
  name: string;
  slug: string;
  values: Array<{
    _id: string; // Keep _id for this component to match existing logic
    name: string;
    slug: string;
    value: string;
  }>;
}

// Custom interface for variants in variant management
export interface VariantManagementVariant {
  _id: string; // Keep _id for this component to match existing logic
  variantCombination: Array<{
    variantTypeId: string;
    variantValueId: string;
  }>;
  sku: string;
  price: number;
  comparePrice?: number;
  costPrice?: number;
  inventory?: number;
  barcode?: string;
}
