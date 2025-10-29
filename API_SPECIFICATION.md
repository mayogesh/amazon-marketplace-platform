# Amazon-Style Marketplace Platform - API Specification

## 1. API Overview

This document defines the RESTful API specification for the Amazon-style marketplace platform, including endpoints, data models, authentication, and response formats.

---

## 2. API Design Principles

### 2.1 RESTful Design
- Resource-based URLs
- HTTP methods for operations (GET, POST, PUT, DELETE, PATCH)
- Stateless communication
- Consistent response formats
- Proper HTTP status codes

### 2.2 API Versioning
```
Base URL: https://api.marketplace.com/v1
Versioning Strategy: URL path versioning
```

### 2.3 Authentication
```typescript
// JWT Bearer Token
Authorization: Bearer <jwt_token>

// API Key (for service-to-service)
X-API-Key: <api_key>
```

### 2.4 Response Format
```typescript
// Success Response
{
  "success": true,
  "data": <response_data>,
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  },
  "timestamp": "2024-01-15T10:30:00Z"
}

// Error Response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 3. Core Data Models

### 3.1 User Models

#### **User**
```typescript
interface User {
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

interface UserRole {
  id: string;
  name: 'consumer' | 'vendor' | 'admin';
  permissions: string[];
}

interface UserPreferences {
  language: string;
  currency: string;
  timezone: string;
  notifications: NotificationPreferences;
}

interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  marketing: boolean;
}
```

#### **Address**
```typescript
interface Address {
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
```

### 3.2 Product Models

#### **Product**
```typescript
interface Product {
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

interface ProductImage {
  id: string;
  url: string;
  alt: string;
  order: number;
  isPrimary: boolean;
}

interface ProductVariant {
  id: string;
  name: string;
  values: VariantValue[];
  sku: string;
  price: number;
  compareAtPrice?: number;
  inventory: number;
  images: string[];
}

interface VariantValue {
  attribute: string;
  value: string;
}

interface ProductAttribute {
  name: string;
  value: string;
  type: 'text' | 'number' | 'boolean' | 'date';
}

interface ProductPricing {
  basePrice: number;
  compareAtPrice?: number;
  costPrice?: number;
  currency: string;
  taxRate: number;
}

interface ProductInventory {
  trackQuantity: boolean;
  quantity: number;
  allowBackorder: boolean;
  lowStockThreshold: number;
}

interface ProductShipping {
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  freeShipping: boolean;
  shippingClass: string;
}

interface ProductSEO {
  title?: string;
  description?: string;
  keywords?: string[];
  slug: string;
}
```

#### **Category**
```typescript
interface Category {
  id: string;
  name: string;
  description?: string;
  slug: string;
  parentId?: string;
  level: number;
  image?: string;
  isActive: boolean;
  sortOrder: number;
  seo: CategorySEO;
  createdAt: string;
  updatedAt: string;
}

interface CategorySEO {
  title?: string;
  description?: string;
  keywords?: string[];
}
```

### 3.3 Order Models

#### **Order**
```typescript
interface Order {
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

type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned'
  | 'refunded';

interface OrderItem {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
  totalPrice: number;
  product: Product;
  variant?: ProductVariant;
}

interface OrderPricing {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
}

interface OrderShipping {
  address: Address;
  method: string;
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
}

interface OrderPayment {
  method: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  transactionId?: string;
  paidAt?: string;
}

interface OrderTimeline {
  status: OrderStatus;
  timestamp: string;
  note?: string;
  updatedBy: string;
}
```

### 3.4 Cart Models

#### **Cart**
```typescript
interface Cart {
  id: string;
  userId?: string;
  sessionId?: string;
  items: CartItem[];
  pricing: CartPricing;
  createdAt: string;
  updatedAt: string;
}

interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
  product: Product;
  variant?: ProductVariant;
}

interface CartPricing {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
}
```

### 3.5 Vendor Models

#### **Vendor**
```typescript
interface Vendor {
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

interface VendorContactInfo {
  email: string;
  phone: string;
  supportEmail?: string;
  supportPhone?: string;
}

interface VendorKYC {
  status: 'pending' | 'approved' | 'rejected';
  documents: KYCDocument[];
  verifiedAt?: string;
  verifiedBy?: string;
}

interface KYCDocument {
  type: 'id' | 'business_license' | 'tax_certificate' | 'bank_account';
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: string;
}

interface VendorSettings {
  autoAcceptOrders: boolean;
  fulfillmentMethod: 'self' | 'platform';
  returnPolicy: string;
  shippingPolicy: string;
  paymentTerms: string;
}

interface VendorPerformance {
  rating: number;
  totalOrders: number;
  onTimeDeliveryRate: number;
  returnRate: number;
  responseTime: number;
}
```

### 3.6 Review Models

#### **Review**
```typescript
interface Review {
  id: string;
  userId: string;
  productId: string;
  orderId: string;
  rating: number;
  title?: string;
  comment?: string;
  images?: string[];
  isVerified: boolean;
  helpful: number;
  notHelpful: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
  user: User;
  product: Product;
}

interface QA {
  id: string;
  productId: string;
  userId: string;
  question: string;
  answer?: string;
  answeredBy?: string;
  answeredAt?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}
```

---

## 4. Authentication Endpoints

### 4.1 User Registration
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "acceptTerms": true,
  "marketingConsent": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "isEmailVerified": false,
      "roles": ["consumer"]
    },
    "token": "jwt_token_here"
  }
}
```

### 4.2 User Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### 4.3 Refresh Token
```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "refresh_token_here"
}
```

### 4.4 Password Reset
```http
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "user@example.com"
}
```

---

## 5. User Management Endpoints

### 5.1 Get User Profile
```http
GET /users/profile
Authorization: Bearer <token>
```

### 5.2 Update User Profile
```http
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01"
}
```

### 5.3 Get User Addresses
```http
GET /users/addresses
Authorization: Bearer <token>
```

### 5.4 Add Address
```http
POST /users/addresses
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "home",
  "firstName": "John",
  "lastName": "Doe",
  "addressLine1": "123 Main St",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001",
  "country": "US",
  "isDefault": true
}
```

---

## 6. Product Catalog Endpoints

### 6.1 Search Products
```http
GET /products/search?q=iphone&category=electronics&minPrice=100&maxPrice=1000&page=1&limit=20
```

**Query Parameters:**
- `q`: Search query
- `category`: Category ID or slug
- `brand`: Brand name
- `minPrice`: Minimum price
- `maxPrice`: Maximum price
- `rating`: Minimum rating
- `inStock`: Filter by stock availability
- `sort`: Sort order (price, rating, popularity, newest)
- `page`: Page number
- `limit`: Items per page

### 6.2 Get Product Details
```http
GET /products/{productId}
```

### 6.3 Get Product Reviews
```http
GET /products/{productId}/reviews?page=1&limit=10&sort=helpful
```

### 6.4 Get Categories
```http
GET /categories?parentId={parentId}&level={level}
```

### 6.5 Get Category Products
```http
GET /categories/{categoryId}/products?page=1&limit=20&sort=popularity
```

---

## 7. Cart Endpoints

### 7.1 Get Cart
```http
GET /cart
Authorization: Bearer <token>
```

### 7.2 Add Item to Cart
```http
POST /cart/items
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_123",
  "variantId": "variant_456",
  "quantity": 2
}
```

### 7.3 Update Cart Item
```http
PUT /cart/items/{itemId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 3
}
```

### 7.4 Remove Cart Item
```http
DELETE /cart/items/{itemId}
Authorization: Bearer <token>
```

### 7.5 Clear Cart
```http
DELETE /cart
Authorization: Bearer <token>
```

---

## 8. Order Endpoints

### 8.1 Create Order
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "product_123",
      "variantId": "variant_456",
      "quantity": 2
    }
  ],
  "shippingAddressId": "address_789",
  "billingAddressId": "address_789",
  "paymentMethodId": "payment_123",
  "shippingMethod": "standard",
  "notes": "Please leave at front door"
}
```

### 8.2 Get User Orders
```http
GET /orders?status=shipped&page=1&limit=10
Authorization: Bearer <token>
```

### 8.3 Get Order Details
```http
GET /orders/{orderId}
Authorization: Bearer <token>
```

### 8.4 Cancel Order
```http
POST /orders/{orderId}/cancel
Authorization: Bearer <token>
Content-Type: application/json

{
  "reason": "Changed mind"
}
```

### 8.5 Request Return
```http
POST /orders/{orderId}/return
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "orderItemId": "item_123",
      "quantity": 1,
      "reason": "defective"
    }
  ],
  "reason": "Product was damaged"
}
```

---

## 9. Vendor Endpoints

### 9.1 Vendor Registration
```http
POST /vendors/register
Authorization: Bearer <token>
Content-Type: application/json

{
  "businessName": "My Store",
  "businessType": "company",
  "description": "Quality products for everyone",
  "website": "https://mystore.com",
  "contactInfo": {
    "email": "contact@mystore.com",
    "phone": "+1234567890"
  },
  "address": {
    "addressLine1": "123 Business St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "US"
  }
}
```

### 9.2 Get Vendor Profile
```http
GET /vendors/profile
Authorization: Bearer <token>
```

### 9.3 Update Vendor Profile
```http
PUT /vendors/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "businessName": "Updated Store Name",
  "description": "Updated description"
}
```

### 9.4 Upload KYC Documents
```http
POST /vendors/kyc/documents
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "type": "business_license",
  "file": <file_data>
}
```

---

## 10. Product Management Endpoints (Vendor)

### 10.1 Get Vendor Products
```http
GET /vendors/products?status=active&page=1&limit=20
Authorization: Bearer <token>
```

### 10.2 Create Product
```http
POST /vendors/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Amazing Product",
  "description": "This is an amazing product",
  "shortDescription": "Amazing product",
  "sku": "PROD-001",
  "categoryId": "category_123",
  "brand": "MyBrand",
  "images": [
    {
      "url": "https://example.com/image1.jpg",
      "alt": "Product image 1",
      "isPrimary": true
    }
  ],
  "variants": [
    {
      "name": "Size",
      "values": [
        {
          "attribute": "Size",
          "value": "Small"
        }
      ],
      "sku": "PROD-001-S",
      "price": 29.99,
      "inventory": 100
    }
  ],
  "pricing": {
    "basePrice": 29.99,
    "currency": "USD",
    "taxRate": 0.08
  },
  "inventory": {
    "trackQuantity": true,
    "quantity": 100,
    "lowStockThreshold": 10
  },
  "shipping": {
    "weight": 1.5,
    "dimensions": {
      "length": 10,
      "width": 8,
      "height": 2
    },
    "freeShipping": false
  }
}
```

### 10.3 Update Product
```http
PUT /vendors/products/{productId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Product Title",
  "price": 34.99
}
```

### 10.4 Delete Product
```http
DELETE /vendors/products/{productId}
Authorization: Bearer <token>
```

### 10.5 Bulk Update Products
```http
POST /vendors/products/bulk-update
Authorization: Bearer <token>
Content-Type: application/json

{
  "updates": [
    {
      "productId": "product_123",
      "price": 29.99,
      "inventory": 50
    },
    {
      "productId": "product_456",
      "status": "inactive"
    }
  ]
}
```

---

## 11. Order Management Endpoints (Vendor)

### 11.1 Get Vendor Orders
```http
GET /vendors/orders?status=pending&page=1&limit=20
Authorization: Bearer <token>
```

### 11.2 Get Order Details
```http
GET /vendors/orders/{orderId}
Authorization: Bearer <token>
```

### 11.3 Update Order Status
```http
PUT /vendors/orders/{orderId}/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "shipped",
  "trackingNumber": "TRK123456789",
  "carrier": "UPS",
  "note": "Package shipped via UPS"
}
```

### 11.4 Process Return Request
```http
POST /vendors/orders/{orderId}/returns/{returnId}/process
Authorization: Bearer <token>
Content-Type: application/json

{
  "action": "approve",
  "note": "Return approved"
}
```

---

## 12. Analytics Endpoints

### 12.1 Get Vendor Analytics
```http
GET /vendors/analytics?period=30d&metrics=sales,orders,revenue
Authorization: Bearer <token>
```

### 12.2 Get Product Performance
```http
GET /vendors/products/{productId}/analytics?period=7d
Authorization: Bearer <token>
```

### 12.3 Get Sales Report
```http
GET /vendors/reports/sales?startDate=2024-01-01&endDate=2024-01-31&format=csv
Authorization: Bearer <token>
```

---

## 13. Messaging Endpoints

### 13.1 Get Conversations
```http
GET /messages/conversations?type=order&orderId={orderId}
Authorization: Bearer <token>
```

### 13.2 Send Message
```http
POST /messages/conversations/{conversationId}/messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Hello, I have a question about my order",
  "type": "text"
}
```

### 13.3 Get Messages
```http
GET /messages/conversations/{conversationId}/messages?page=1&limit=20
Authorization: Bearer <token>
```

---

## 14. Notification Endpoints

### 14.1 Get Notifications
```http
GET /notifications?unreadOnly=true&page=1&limit=20
Authorization: Bearer <token>
```

### 14.2 Mark Notification as Read
```http
PUT /notifications/{notificationId}/read
Authorization: Bearer <token>
```

### 14.3 Update Notification Preferences
```http
PUT /notifications/preferences
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": true,
  "sms": false,
  "push": true,
  "marketing": false
}
```

---

## 15. Admin Endpoints

### 15.1 Get Platform Statistics
```http
GET /admin/statistics?period=30d
Authorization: Bearer <admin_token>
```

### 15.2 Get Vendor Applications
```http
GET /admin/vendors/applications?status=pending&page=1&limit=20
Authorization: Bearer <admin_token>
```

### 15.3 Approve Vendor
```http
POST /admin/vendors/{vendorId}/approve
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "note": "All documents verified"
}
```

### 15.4 Get Dispute Reports
```http
GET /admin/disputes?status=open&page=1&limit=20
Authorization: Bearer <admin_token>
```

---

## 16. Error Codes

### 16.1 HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `422` - Validation Error
- `429` - Rate Limited
- `500` - Internal Server Error

### 16.2 Custom Error Codes
```typescript
enum ErrorCode {
  // Authentication
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  
  // Validation
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  REQUIRED_FIELD_MISSING = 'REQUIRED_FIELD_MISSING',
  INVALID_FORMAT = 'INVALID_FORMAT',
  
  // Business Logic
  INSUFFICIENT_INVENTORY = 'INSUFFICIENT_INVENTORY',
  ORDER_NOT_CANCELLABLE = 'ORDER_NOT_CANCELLABLE',
  VENDOR_NOT_APPROVED = 'VENDOR_NOT_APPROVED',
  
  // System
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR = 'INTERNAL_ERROR'
}
```

---

## 17. Rate Limiting

### 17.1 Rate Limits
```typescript
interface RateLimit {
  endpoint: string;
  limit: number;
  window: string; // '1m', '1h', '1d'
  scope: 'user' | 'ip' | 'global';
}

const rateLimits: RateLimit[] = [
  { endpoint: '/auth/login', limit: 5, window: '15m', scope: 'ip' },
  { endpoint: '/auth/register', limit: 3, window: '1h', scope: 'ip' },
  { endpoint: '/products/search', limit: 100, window: '1m', scope: 'user' },
  { endpoint: '/orders', limit: 10, window: '1m', scope: 'user' },
  { endpoint: '/vendors/products', limit: 50, window: '1m', scope: 'user' }
];
```

### 17.2 Rate Limit Headers
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642248000
```

---

## 18. Webhook Events

### 18.1 Webhook Configuration
```http
POST /webhooks
Authorization: Bearer <token>
Content-Type: application/json

{
  "url": "https://your-app.com/webhooks",
  "events": ["order.created", "order.shipped", "payment.completed"],
  "secret": "webhook_secret_key"
}
```

### 18.2 Webhook Events
```typescript
interface WebhookEvent {
  id: string;
  type: string;
  data: any;
  timestamp: string;
  signature: string;
}

// Order Events
'order.created'
'order.confirmed'
'order.shipped'
'order.delivered'
'order.cancelled'
'order.returned'

// Payment Events
'payment.completed'
'payment.failed'
'payment.refunded'

// Vendor Events
'vendor.approved'
'vendor.suspended'
'vendor.rejected'

// Product Events
'product.created'
'product.updated'
'product.deleted'
```

---

## 19. API Testing

### 19.1 Postman Collection
```json
{
  "info": {
    "name": "Marketplace API",
    "version": "1.0.0"
  },
  "auth": {
    "type": "bearer",
    "bearer": [
      {
        "key": "token",
        "value": "{{jwt_token}}",
        "type": "string"
      }
    ]
  },
  "variable": [
    {
      "key": "base_url",
      "value": "https://api.marketplace.com/v1"
    }
  ]
}
```

### 19.2 OpenAPI Specification
```yaml
openapi: 3.0.0
info:
  title: Marketplace API
  version: 1.0.0
  description: Amazon-style marketplace platform API
servers:
  - url: https://api.marketplace.com/v1
    description: Production server
  - url: https://staging-api.marketplace.com/v1
    description: Staging server
paths:
  /products:
    get:
      summary: Search products
      parameters:
        - name: q
          in: query
          schema:
            type: string
          description: Search query
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ProductListResponse'
```

This API specification provides a comprehensive foundation for building the Amazon-style marketplace platform with clear endpoints, data models, and integration patterns.
