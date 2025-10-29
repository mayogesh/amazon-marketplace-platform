// Common types used across the platform
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  avatar?: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  roles: UserRole[];
  preferences: UserPreferences;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  createdAt: string;
  updatedAt: string;
}

export interface UserRole {
  id: string;
  name: 'consumer' | 'vendor' | 'admin';
  permissions: string[];
}

export interface UserPreferences {
  language: string;
  currency: string;
  timezone: string;
  notifications: NotificationPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  marketing: boolean;
}

export interface Address {
  id: string;
  userId: string;
  type: 'home' | 'work' | 'other';
  firstName: string;
  lastName: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentMethod {
  id: string;
  userId: string;
  type: 'card' | 'bank' | 'wallet';
  provider: string;
  last4: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  vendorId: string;
  title: string;
  description: string;
  shortDescription: string;
  sku: string;
  categoryId: string;
  brand?: string;
  images: ProductImage[];
  variants: ProductVariant[];
  attributes: ProductAttribute[];
  pricing: ProductPricing;
  inventory: ProductInventory;
  shipping: ProductShipping;
  seo: ProductSEO;
  status: 'active' | 'inactive' | 'draft' | 'archived';
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  order: number;
  isPrimary: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  values: VariantValue[];
  sku: string;
  price: number;
  compareAtPrice?: number;
  inventory: number;
  images: string[];
}

export interface VariantValue {
  attribute: string;
  value: string;
}

export interface ProductAttribute {
  name: string;
  value: string;
  type: 'text' | 'number' | 'boolean' | 'date';
}

export interface ProductPricing {
  basePrice: number;
  compareAtPrice?: number;
  costPrice?: number;
  currency: string;
  taxRate: number;
}

export interface ProductInventory {
  trackQuantity: boolean;
  quantity: number;
  allowBackorder: boolean;
  lowStockThreshold: number;
}

export interface ProductShipping {
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  freeShipping: boolean;
  shippingClass: string;
}

export interface ProductSEO {
  title?: string;
  description?: string;
  keywords?: string[];
  slug: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  items: OrderItem[];
  pricing: OrderPricing;
  shipping: OrderShipping;
  payment: OrderPayment;
  timeline: OrderTimeline[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned'
  | 'refunded';

export interface OrderItem {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
  totalPrice: number;
  product: Product;
  variant?: ProductVariant;
}

export interface OrderPricing {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
}

export interface OrderShipping {
  address: Address;
  method: string;
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
}

export interface OrderPayment {
  method: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  transactionId?: string;
  paidAt?: string;
}

export interface OrderTimeline {
  status: OrderStatus;
  timestamp: string;
  note?: string;
  updatedBy: string;
}

export interface Cart {
  id: string;
  userId?: string;
  sessionId?: string;
  items: CartItem[];
  pricing: CartPricing;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
  product: Product;
  variant?: ProductVariant;
}

export interface CartPricing {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
}

export interface Vendor {
  id: string;
  userId: string;
  businessName: string;
  businessType: 'individual' | 'company';
  description?: string;
  logo?: string;
  website?: string;
  contactInfo: VendorContactInfo;
  address: Address;
  kyc: VendorKYC;
  settings: VendorSettings;
  performance: VendorPerformance;
  status: 'pending' | 'approved' | 'suspended' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface VendorContactInfo {
  email: string;
  phone: string;
  supportEmail?: string;
  supportPhone?: string;
}

export interface VendorKYC {
  status: 'pending' | 'approved' | 'rejected';
  documents: KYCDocument[];
  verifiedAt?: string;
  verifiedBy?: string;
}

export interface KYCDocument {
  type: 'id' | 'business_license' | 'tax_certificate' | 'bank_account';
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: string;
}

export interface VendorSettings {
  autoAcceptOrders: boolean;
  fulfillmentMethod: 'self' | 'platform';
  returnPolicy: string;
  shippingPolicy: string;
  paymentTerms: string;
}

export interface VendorPerformance {
  rating: number;
  totalOrders: number;
  onTimeDeliveryRate: number;
  returnRate: number;
  responseTime: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: {
    pagination?: PaginationMeta;
  };
  timestamp: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Array<{
    field: string;
    message: string;
  }>;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Common utility types
export type ID = string;
export type Timestamp = string;
export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'zh' | 'ja' | 'ko';
