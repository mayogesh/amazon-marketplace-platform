# Amazon-Style Marketplace Platform - Wireframes & User Flow Design

## 1. Consumer User Flows

### 1.1 Consumer Onboarding Flow

#### **Step 1: Landing Page**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Amazon-Style Marketplace                            │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  🔍 Search for products, brands, and more...     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [Sign In]  [Create Account]  [Become a Seller]        │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  📱 Shop on the go with our mobile app         │   │
│  │  [Download iOS] [Download Android]             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  🛍️ Popular Categories:                                │
│  [Electronics] [Fashion] [Home] [Sports] [Books]      │
│                                                         │
│  🔥 Trending Deals:                                   │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                    │
│  │ 📱  │ │ 👕  │ │ 🏠  │ │ ⚽  │                    │
│  │$299 │ │$29  │ │$199 │ │$49  │                    │
│  └─────┘ └─────┘ └─────┘ └─────┘                    │
└─────────────────────────────────────────────────────────┘
```

#### **Step 2: Registration Form**
```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Home                                        │
│                                                         │
│  Create Your Account                                   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  First Name: [________________]                │   │
│  │  Last Name:  [________________]                │   │
│  │  Email:      [________________]                │   │
│  │  Password:   [________________]                │   │
│  │  Phone:      [________________]                │   │
│  │                                             │   │
│  │  ☐ I agree to Terms of Service              │   │
│  │  ☐ I want to receive marketing emails       │   │
│  │                                             │   │
│  │  [Create Account]                            │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Already have an account? [Sign In]                     │
└─────────────────────────────────────────────────────────┘
```

#### **Step 3: Email Verification**
```
┌─────────────────────────────────────────────────────────┐
│  ✅ Account Created Successfully!                       │
│                                                         │
│  We've sent a verification email to:                   │
│  user@example.com                                       │
│                                                         │
│  Please check your email and click the verification     │
│  link to activate your account.                         │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  📧 Didn't receive the email?                   │   │
│  │  [Resend Email] [Change Email]                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [Continue Shopping] [Go to Dashboard]                  │
└─────────────────────────────────────────────────────────┘
```

### 1.2 Product Discovery Flow

#### **Step 1: Home Page (Logged In)**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Marketplace  🔍 [Search...]  🛒 Cart(2)  👤 Profile │
│                                                         │
│  Welcome back, John! 👋                                │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  🔍 Search for products, brands, and more...     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  🎯 Recommended for You:                               │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                    │
│  │ 📱  │ │ 🎧  │ │ ⌚  │ │ 📚  │                    │
│  │$299 │ │$89  │ │$199 │ │$15  │                    │
│  │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│                    │
│  └─────┘ └─────┘ └─────┘ └─────┘                    │
│                                                         │
│  🏷️ Categories:                                        │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                    │
│  │ 📱  │ │ 👕  │ │ 🏠  │ │ ⚽  │                    │
│  │Elect│ │Fash│ │Home │ │Sport│                    │
│  └─────┘ └─────┘ └─────┘ └─────┘                    │
│                                                         │
│  🔥 Today's Deals:                                     │
│  ┌─────────────────────────────────────────────────┐   │
│  │  📱 iPhone 15 Pro - 20% OFF                      │   │
│  │  ⏰ Deal ends in 2h 15m                         │   │
│  │  [Shop Now]                                     │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### **Step 2: Search Results**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Marketplace  🔍 [iPhone case]  🛒 Cart(2)  👤 Profile│
│                                                         │
│  Results for "iPhone case" (1,234 products)             │
│                                                         │
│  ┌─────────────────┐ ┌─────────────────────────────────┐ │
│  │ 🔍 Filters      │ │ Sort by: [Relevance ▼]          │ │
│  │                 │ │                                 │ │
│  │ 💰 Price        │ │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ │ │
│  │ $0 - $500       │ │ │ 📱  │ │ 📱  │ │ 📱  │ │ 📱  │ │ │
│  │ [Apply]         │ │ │$15  │ │$25  │ │$35  │ │$45  │ │ │
│  │                 │ │ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │ │
│  │ 🏷️ Brand        │ │ └─────┘ └─────┘ └─────┘ └─────┘ │ │
│  │ ☐ Apple         │ │                                 │ │
│  │ ☐ Samsung       │ │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ │ │
│  │ ☐ Spigen        │ │ │ 📱  │ │ 📱  │ │ 📱  │ │ 📱  │ │ │
│  │                 │ │ │$55  │ │$65  │ │$75  │ │$85  │ │ │
│  │ 🚚 Shipping     │ │ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │⭐⭐⭐⭐⭐│ │ │
│  │ ☐ Free Shipping │ │ └─────┘ └─────┘ └─────┘ └─────┘ │ │
│  │ ☐ Prime Delivery│ │                                 │ │
│  │                 │ │ [Load More Products]             │ │
│  │ ⭐ Rating        │ │                                 │ │
│  │ ☐ 4+ Stars      │ │                                 │ │
│  │ ☐ 3+ Stars      │ │                                 │ │
│  └─────────────────┘ └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

#### **Step 3: Product Detail Page**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Marketplace  🔍 [Search...]  🛒 Cart(2)  👤 Profile │
│                                                         │
│  📱 iPhone 15 Pro Case - Clear Protection              │
│  by TechGuard • ⭐⭐⭐⭐⭐ (1,234 reviews)                  │
│                                                         │
│  ┌─────────────────┐ ┌─────────────────────────────────┐ │
│  │                 │ │ Price: $24.99                    │ │
│  │     📱          │ │ List Price: $34.99              │ │
│  │   ┌─────┐       │ │ You Save: $10.00 (29%)          │ │
│  │   │     │       │ │                                 │ │
│  │   └─────┘       │ │ 🎨 Color: [Clear] [Black] [Blue]│ │
│  │                 │ │                                 │ │
│  │ [◀] [▶] [●] [●] │ │ 📏 Size: [Standard] [Plus]     │ │
│  │                 │ │                                 │ │
│  │ [View All Images]│ │ Quantity: [1] [▼]              │ │
│  └─────────────────┘ │                                 │ │
│                     │ [Add to Cart] [Buy Now]         │ │
│                     │                                 │ │
│                     │ 🚚 Free shipping on orders $25+ │ │
│                     │ 📦 Usually ships within 1-2 days│ │
│                     │ 🔄 30-day return policy         │ │
│                     │                                 │ │
│                     │ 📋 Product Details:             │ │
│                     │ • Crystal clear protection      │ │
│                     │ • Wireless charging compatible   │ │
│                     │ • Raised edges for screen       │ │
│                     │ • Military-grade protection     │ │
│                     │                                 │ │
│                     │ ❓ Questions & Answers:         │ │
│                     │ Q: Does this work with MagSafe?  │ │
│                     │ A: Yes, it's fully compatible... │ │
│                     │                                 │ │
│                     │ 📝 Customer Reviews:            │ │
│                     │ ⭐⭐⭐⭐⭐ Great case! (234)        │ │
│                     │ ⭐⭐⭐⭐ Good protection (156)      │ │
│                     │ ⭐⭐⭐ Average quality (89)        │ │
│                     │                                 │ │
│                     │ [See All Reviews]               │ │
│                     └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 1.3 Shopping Cart Flow

#### **Step 1: Cart Page**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Marketplace  🔍 [Search...]  🛒 Cart(3)  👤 Profile │
│                                                         │
│  Shopping Cart (3 items)                               │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📱 iPhone 15 Pro Case - Clear                       │ │
│  │ by TechGuard                                        │ │
│  │ Color: Clear • Size: Standard                      │ │
│  │ $24.99 × 1 = $24.99                                │ │
│  │ [Remove] [Save for Later] [Edit]                    │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🎧 Wireless Headphones                             │ │
│  │ by AudioTech                                        │ │
│  │ Color: Black                                        │ │
│  │ $89.99 × 1 = $89.99                                │ │
│  │ [Remove] [Save for Later] [Edit]                    │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ ⌚ Smart Watch Band                                 │ │
│  │ by WatchPro                                         │ │
│  │ Color: Blue • Size: Large                          │ │
│  │ $35.99 × 1 = $35.99                                │ │
│  │ [Remove] [Save for Later] [Edit]                   │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Order Summary:                                      │ │
│  │ Subtotal: $150.97                                  │ │
│  │ Shipping: $0.00 (Free shipping!)                    │ │
│  │ Tax: $12.08                                         │ │
│  │ Total: $163.05                                      │ │
│  │                                                     │ │
│  │ [Proceed to Checkout]                              │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  💡 You're $14.03 away from free shipping!             │
│  [Continue Shopping]                                   │
└─────────────────────────────────────────────────────────┘
```

### 1.4 Checkout Flow

#### **Step 1: Shipping Information**
```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Cart                                        │
│                                                         │
│  Checkout                                               │
│                                                         │
│  Step 1 of 3: Shipping Information                      │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📍 Shipping Address:                               │ │
│  │                                                     │ │
│  │ ☐ Use default address                              │ │
│  │ John Doe                                            │ │
│  │ 123 Main Street                                     │ │
│  │ New York, NY 10001                                 │ │
│  │ United States                                       │ │
│  │                                                     │ │
│  │ [Edit] [Add New Address]                           │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🚚 Shipping Method:                                │ │
│  │                                                     │ │
│  │ ☐ Standard Shipping (5-7 days) - FREE               │ │
│  │ ☐ Express Shipping (2-3 days) - $9.99              │ │
│  │ ☐ Overnight Shipping (1 day) - $19.99              │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Order Summary:                                      │ │
│  │ iPhone Case × 1: $24.99                             │ │
│  │ Headphones × 1: $89.99                             │ │
│  │ Watch Band × 1: $35.99                             │ │
│  │ Subtotal: $150.97                                   │ │
│  │ Shipping: $0.00                                     │ │
│  │ Tax: $12.08                                         │ │
│  │ Total: $163.05                                       │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  [Continue to Payment]                                 │
└─────────────────────────────────────────────────────────┘
```

#### **Step 2: Payment Information**
```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Shipping                                    │
│                                                         │
│  Checkout                                               │
│                                                         │
│  Step 2 of 3: Payment Information                       │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 💳 Payment Method:                                  │ │
│  │                                                     │ │
│  │ ☐ Use saved payment method                          │ │
│  │ **** **** **** 1234 (Exp: 12/25)                   │ │
│  │                                                     │ │
│  │ ☐ Add new payment method                            │ │
│  │ Card Number: [________________]                     │ │
│  │ Expiry: [MM/YY] CVV: [___]                         │ │
│  │ Name on Card: [________________]                    │ │
│  │                                                     │ │
│  │ ☐ Save this payment method                         │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🎁 Promo Code:                                      │ │
│  │ [Enter code] [Apply]                                │ │
│  │ Applied: SAVE10 (-$16.31)                          │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Order Summary:                                      │ │
│  │ Subtotal: $150.97                                   │ │
│  │ Shipping: $0.00                                     │ │
│  │ Discount: -$16.31                                   │ │
│  │ Tax: $10.77                                         │ │
│  │ Total: $145.43                                       │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  [Continue to Review]                                  │
└─────────────────────────────────────────────────────────┘
```

#### **Step 3: Order Review**
```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Payment                                     │
│                                                         │
│  Checkout                                               │
│                                                         │
│  Step 3 of 3: Review Your Order                        │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📍 Shipping Address:                                │ │
│  │ John Doe                                            │ │
│  │ 123 Main Street                                     │ │
│  │ New York, NY 10001                                  │ │
│  │                                                     │ │
│  │ 🚚 Standard Shipping (5-7 days) - FREE             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 💳 Payment Method:                                  │ │
│  │ **** **** **** 1234 (Exp: 12/25)                   │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📦 Order Items:                                     │ │
│  │ iPhone Case × 1: $24.99                             │ │
│  │ Headphones × 1: $89.99                             │ │
│  │ Watch Band × 1: $35.99                             │ │
│  │                                                     │ │
│  │ Subtotal: $150.97                                   │ │
│  │ Shipping: $0.00                                      │ │
│  │ Discount: -$16.31                                   │ │
│  │ Tax: $10.77                                         │ │
│  │ Total: $145.43                                       │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ☐ I agree to the Terms of Service and Privacy Policy   │
│                                                         │
│  [Place Order]                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Vendor User Flows

### 2.1 Vendor Onboarding Flow

#### **Step 1: Vendor Registration**
```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Home                                        │
│                                                         │
│  Become a Seller                                       │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🏢 Business Information:                            │ │
│  │                                                     │ │
│  │ Business Name: [________________]                  │ │
│  │ Business Type: [Individual ▼]                     │ │
│  │ Description: [________________]                    │ │
│  │ Website: [________________]                        │ │
│  │                                                     │ │
│  │ 📞 Contact Information:                            │ │
│  │ Email: [________________]                          │ │
│  │ Phone: [________________]                          │ │
│  │                                                     │ │
│  │ 📍 Business Address:                               │ │
│  │ Address: [________________]                         │ │
│  │ City: [________________]                           │ │
│  │ State: [________________]                           │ │
│  │ Postal Code: [________________]                     │ │
│  │ Country: [United States ▼]                         │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ☐ I agree to the Seller Agreement and Terms           │
│                                                         │
│  [Create Seller Account]                               │
└─────────────────────────────────────────────────────────┘
```

#### **Step 2: KYC Verification**
```
┌─────────────────────────────────────────────────────────┐
│  ← Back to Registration                                │
│                                                         │
│  Identity Verification                                 │
│                                                         │
│  To start selling, we need to verify your identity.     │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📄 Required Documents:                              │ │
│  │                                                     │ │
│  │ 1. Government-issued ID                            │ │
│  │    [Upload Document]                               │ │
│  │                                                     │ │
│  │ 2. Business License (if applicable)                │ │
│  │    [Upload Document]                               │ │
│  │                                                     │ │
│  │ 3. Bank Account Information                        │ │
│  │    Account Number: [________________]              │ │
│  │    Routing Number: [________________]              │ │
│  │    Account Holder: [________________]              │ │
│  │                                                     │ │
│  │ 4. Tax Information                                 │ │
│  │    SSN/EIN: [________________]                     │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  📋 Verification Process:                               │
│  • Upload documents                                    │
│  • Review by our team (1-2 business days)             │
│  • Start selling once approved                         │
│                                                         │
│  [Submit for Review]                                   │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Vendor Dashboard

#### **Main Dashboard**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Seller Dashboard  👤 Profile  📊 Analytics  ⚙️ Settings│
│                                                         │
│  Welcome back, TechGuard! 👋                            │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📊 Today's Overview:                                │ │
│  │ Orders: 12 | Revenue: $1,234 | Views: 2,456         │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────┐ ┌─────────────────────────────────┐ │
│  │ 📦 Orders       │ │ 💰 Revenue                      │ │
│  │                 │ │                                 │ │
│  │ Pending: 3      │ │ Today: $1,234                   │ │
│  │ Processing: 5   │ │ This Week: $8,456               │ │
│  │ Shipped: 4      │ │ This Month: $34,567             │ │
│  │                 │ │                                 │ │
│  │ [View All]      │ │ [View Details]                  │ │
│  └─────────────────┘ └─────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────┐ ┌─────────────────────────────────┐ │
│  │ 📱 Products     │ │ ⭐ Performance                   │ │
│  │                 │ │                                 │ │
│  │ Active: 45      │ │ Rating: 4.8/5                   │ │
│  │ Low Stock: 3    │ │ Response Time: 2h               │ │
│  │ Out of Stock: 1 │ │ On-time Delivery: 98%           │ │
│  │                 │ │                                 │ │
│  │ [Manage]        │ │ [View Details]                  │ │
│  └─────────────────┘ └─────────────────────────────────┘ │
│                                                         │
│  🔔 Recent Notifications:                               │
│  • New order #12345 received                           │
│  • Product "iPhone Case" is low on stock              │
│  • Customer review received for "Wireless Headphones" │
│                                                         │
│  [View All Notifications]                              │
└─────────────────────────────────────────────────────────┘
```

### 2.3 Product Management

#### **Product List**
```
┌─────────────────────────────────────────────────────────┐
│  ← Dashboard  Products  [Add New Product]                │
│                                                         │
│  My Products (45 items)                                │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🔍 Search products... [Filter ▼] [Sort ▼]          │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📱 iPhone 15 Pro Case - Clear                      │ │
│  │ SKU: PROD-001 | Price: $24.99 | Stock: 45         │ │
│  │ Views: 1,234 | Orders: 89 | Rating: ⭐⭐⭐⭐⭐        │ │
│  │ [Edit] [Duplicate] [Deactivate] [View]             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🎧 Wireless Headphones                             │ │
│  │ SKU: PROD-002 | Price: $89.99 | Stock: 12         │ │
│  │ Views: 2,456 | Orders: 156 | Rating: ⭐⭐⭐⭐⭐        │ │
│  │ [Edit] [Duplicate] [Deactivate] [View]             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ ⌚ Smart Watch Band                                 │ │
│  │ SKU: PROD-003 | Price: $35.99 | Stock: 0 ⚠️        │ │
│  │ Views: 567 | Orders: 23 | Rating: ⭐⭐⭐⭐            │ │
│  │ [Edit] [Duplicate] [Restock] [View]                │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  [Load More Products]                                  │
└─────────────────────────────────────────────────────────┘
```

#### **Add New Product**
```
┌─────────────────────────────────────────────────────────┐
│  ← Products  Add New Product                            │
│                                                         │
│  Create New Product                                     │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📝 Basic Information:                               │ │
│  │                                                     │ │
│  │ Product Name: [________________]                    │ │
│  │ Description: [________________]                     │ │
│  │ Short Description: [________________]               │ │
│  │ SKU: [________________]                            │ │
│  │ Category: [Electronics ▼]                          │ │
│  │ Brand: [________________]                           │ │
│  │                                                     │ │
│  │ 🖼️ Product Images:                                 │ │
│  │ [Upload Images] (Max 10 images)                    │ │
│  │                                                     │ │
│  │ 💰 Pricing:                                         │ │
│  │ Base Price: $[____]                                 │ │
│  │ Compare at Price: $[____]                          │ │
│  │ Cost Price: $[____]                                 │ │
│  │                                                     │ │
│  │ 📦 Inventory:                                       │ │
│  │ Track Quantity: ☐ Yes                              │ │
│  │ Quantity: [____]                                    │ │
│  │ Low Stock Alert: [____]                            │ │
│  │ Allow Backorder: ☐ Yes                             │ │
│  │                                                     │ │
│  │ 🚚 Shipping:                                        │ │
│  │ Weight: [____] lbs                                  │ │
│  │ Dimensions: L[____] × W[____] × H[____]            │ │
│  │ Free Shipping: ☐ Yes                               │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  [Save as Draft] [Publish Product]                      │
└─────────────────────────────────────────────────────────┘
```

---

## 3. Mobile App Wireframes

### 3.1 Consumer Mobile App

#### **Home Screen**
```
┌─────────────────────────────────────────────────────────┐
│  🔍 [Search products...]  🛒  👤                      │
│                                                         │
│  Good morning, John! 👋                                │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🎯 Recommended for You                              │ │
│  │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                    │ │
│  │ │ 📱  │ │ 🎧  │ │ ⌚  │ │ 📚  │                    │ │
│  │ │$299 │ │$89  │ │$199 │ │$15  │                    │ │
│  │ └─────┘ └─────┘ └─────┘ └─────┘                    │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🏷️ Categories                                       │ │
│  │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                    │ │
│  │ │ 📱  │ │ 👕  │ │ 🏠  │ │ ⚽  │                    │ │
│  │ │Elect│ │Fash│ │Home │ │Sport│                    │ │
│  │ └─────┘ └─────┘ └─────┘ └─────┘                    │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🔥 Today's Deals                                    │ │
│  │ 📱 iPhone 15 Pro - 20% OFF                          │ │
│  │ ⏰ Deal ends in 2h 15m                             │ │
│  │ [Shop Now]                                          │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  🏠  🔍  🛒  📦  👤                                    │
└─────────────────────────────────────────────────────────┘
```

#### **Product Detail (Mobile)**
```
┌─────────────────────────────────────────────────────────┐
│  ←  🔍  🛒  👤                                         │
│                                                         │
│  📱 iPhone 15 Pro Case                                  │
│  by TechGuard • ⭐⭐⭐⭐⭐ (1,234)                          │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │     📱                                              │ │
│  │   ┌─────┐                                           │ │
│  │   │     │                                           │ │
│  │   └─────┘                                           │ │
│  │ [◀] [▶] [●] [●] [●]                                │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  Price: $24.99                                          │
│  List Price: $34.99                                    │
│  You Save: $10.00 (29%)                                │
│                                                         │
│  🎨 Color: [Clear] [Black] [Blue]                       │
│  📏 Size: [Standard] [Plus]                             │
│  Quantity: [1] [▼]                                     │
│                                                         │
│  [Add to Cart] [Buy Now]                               │
│                                                         │
│  🚚 Free shipping on orders $25+                       │
│  📦 Usually ships within 1-2 days                      │
│  🔄 30-day return policy                               │
│                                                         │
│  📋 Product Details                                     │
│  • Crystal clear protection                            │
│  • Wireless charging compatible                         │
│  • Raised edges for screen                             │
│  • Military-grade protection                           │
│                                                         │
│  ❓ Questions & Answers                                 │
│  Q: Does this work with MagSafe?                       │
│  A: Yes, it's fully compatible...                       │
│                                                         │
│  📝 Customer Reviews                                   │
│  ⭐⭐⭐⭐⭐ Great case! (234)                             │
│  ⭐⭐⭐⭐ Good protection (156)                           │
│  ⭐⭐⭐ Average quality (89)                             │
│                                                         │
│  [See All Reviews]                                     │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Vendor Mobile App

#### **Vendor Dashboard (Mobile)**
```
┌─────────────────────────────────────────────────────────┐
│  🏪 Seller Dashboard  👤  ⚙️                            │
│                                                         │
│  Welcome back, TechGuard! 👋                            │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📊 Today's Overview                                  │ │
│  │ Orders: 12 | Revenue: $1,234                        │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📦 Orders (3 pending)                               │ │
│  │ Order #12345 - $89.99                               │ │
│  │ Order #12346 - $24.99                               │ │
│  │ Order #12347 - $35.99                               │ │
│  │ [View All Orders]                                   │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📱 Products (45 active)                             │ │
│  │ Low Stock: 3 items                                  │ │
│  │ Out of Stock: 1 item                                │ │
│  │ [Manage Products]                                   │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ ⭐ Performance                                      │ │
│  │ Rating: 4.8/5                                       │ │
│  │ Response Time: 2h                                   │ │
│  │ On-time Delivery: 98%                              │ │
│  │ [View Details]                                     │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  🔔 3 new notifications                                │
│                                                         │
│  🏠  📦  📱  📊  👤                                    │
└─────────────────────────────────────────────────────────┘
```

---

## 4. PWA Features

### 4.1 PWA Installation Prompt
```
┌─────────────────────────────────────────────────────────┐
│  📱 Install Marketplace App                             │
│                                                         │
│  Get the full app experience with:                      │
│  • Faster loading                                      │
│  • Offline browsing                                    │
│  • Push notifications                                   │
│  • Add to home screen                                  │
│                                                         │
│  [Install App] [Not Now] [Learn More]                  │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Offline Mode
```
┌─────────────────────────────────────────────────────────┐
│  📱 Marketplace (Offline)                              │
│                                                         │
│  You're currently offline, but you can still:           │
│                                                         │
│  • Browse recently viewed products                      │
│  • View your cart                                      │
│  • Check order status                                  │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 📱 Recently Viewed                                 │ │
│  │ iPhone 15 Pro Case                                  │ │
│  │ Wireless Headphones                                │ │
│  │ Smart Watch Band                                    │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ 🛒 Your Cart (2 items)                            │ │
│  │ iPhone Case × 1: $24.99                            │ │
│  │ Headphones × 1: $89.99                             │ │
│  │ Total: $114.98                                      │ │
│  │                                                     │ │
│  │ [Checkout when online]                             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                         │
│  🔄 [Retry Connection]                                 │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Key Design Principles

### 5.1 User Experience Principles
- **Mobile-First**: All designs prioritize mobile experience
- **Progressive Enhancement**: Features work on all devices
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Fast loading and smooth interactions
- **Consistency**: Unified design language across platforms

### 5.2 Visual Design Guidelines
- **Color Scheme**: Primary blue, secondary green, accent orange
- **Typography**: Clear, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins
- **Icons**: Intuitive, universally understood symbols
- **Images**: High-quality, optimized product photos

### 5.3 Interaction Patterns
- **Touch-Friendly**: Minimum 44px touch targets
- **Gesture Support**: Swipe, pinch, pull-to-refresh
- **Feedback**: Visual and haptic feedback for actions
- **Loading States**: Clear loading indicators and skeletons
- **Error Handling**: Helpful error messages and recovery options

This comprehensive wireframe design provides a clear visual guide for implementing the Amazon-style marketplace platform across all user touchpoints, ensuring a consistent and intuitive user experience.
