# Amazon-Style Marketplace Platform - Project Structure

## 1. Monorepo Structure Overview

```
amazon-marketplace-platform/
├── README.md
├── package.json                    # Root package.json for workspace management
├── lerna.json                      # Lerna configuration for monorepo
├── .gitignore
├── .env.example
├── docker-compose.yml              # Local development environment
├── docker-compose.prod.yml         # Production environment
├── kubernetes/                     # Kubernetes deployment manifests
├── docs/                          # Documentation
├── scripts/                       # Build and deployment scripts
├── shared/                        # Shared libraries and utilities
├── services/                      # Backend microservices
├── apps/                          # Frontend applications
├── mobile/                        # Mobile applications
├── tools/                         # Development tools and scripts
└── tests/                         # Integration and E2E tests
```

---

## 2. Detailed Directory Structure

### 2.1 Root Level Files

```
amazon-marketplace-platform/
├── README.md                      # Project overview and setup instructions
├── package.json                   # Workspace configuration
├── lerna.json                     # Lerna monorepo configuration
├── .gitignore                     # Git ignore rules
├── .env.example                   # Environment variables template
├── .github/                       # GitHub workflows and templates
│   ├── workflows/
│   │   ├── ci.yml                 # Continuous integration
│   │   ├── cd.yml                 # Continuous deployment
│   │   └── security.yml           # Security scanning
│   └── ISSUE_TEMPLATE/
├── docker-compose.yml             # Local development stack
├── docker-compose.prod.yml        # Production stack
├── kubernetes/                    # Kubernetes manifests
│   ├── base/                      # Base configurations
│   ├── overlays/                  # Environment-specific overlays
│   │   ├── dev/
│   │   ├── staging/
│   │   └── prod/
│   └── helm/                      # Helm charts
└── terraform/                     # Infrastructure as Code
    ├── modules/
    ├── environments/
    └── main.tf
```

### 2.2 Documentation (`docs/`)

```
docs/
├── README.md                      # Documentation index
├── architecture/                  # Architecture documentation
│   ├── system-design.md
│   ├── api-design.md
│   ├── database-design.md
│   └── security-design.md
├── development/                   # Development guides
│   ├── getting-started.md
│   ├── coding-standards.md
│   ├── testing-guide.md
│   └── deployment-guide.md
├── user-guides/                   # User documentation
│   ├── consumer-guide.md
│   ├── vendor-guide.md
│   └── admin-guide.md
├── api/                          # API documentation
│   ├── openapi/                  # OpenAPI specifications
│   ├── postman/                  # Postman collections
│   └── examples/                 # API usage examples
└── diagrams/                     # Architecture diagrams
    ├── system-overview.png
    ├── data-flow.png
    └── deployment-diagram.png
```

### 2.3 Shared Libraries (`shared/`)

```
shared/
├── types/                        # TypeScript type definitions
│   ├── common/                   # Common types
│   │   ├── user.ts
│   │   ├── product.ts
│   │   ├── order.ts
│   │   └── payment.ts
│   ├── api/                      # API types
│   │   ├── requests.ts
│   │   ├── responses.ts
│   │   └── errors.ts
│   └── index.ts
├── utils/                        # Utility functions
│   ├── validation/               # Validation utilities
│   │   ├── schemas.ts
│   │   ├── validators.ts
│   │   └── sanitizers.ts
│   ├── formatting/              # Data formatting
│   │   ├── currency.ts
│   │   ├── date.ts
│   │   └── text.ts
│   ├── crypto/                   # Cryptographic utilities
│   │   ├── hashing.ts
│   │   ├── encryption.ts
│   │   └── tokens.ts
│   └── index.ts
├── constants/                    # Application constants
│   ├── api-endpoints.ts
│   ├── error-codes.ts
│   ├── status-codes.ts
│   └── index.ts
├── config/                       # Configuration management
│   ├── database.ts
│   ├── redis.ts
│   ├── elasticsearch.ts
│   └── index.ts
└── middleware/                   # Shared middleware
    ├── auth.ts
    ├── validation.ts
    ├── logging.ts
    └── error-handling.ts
```

### 2.4 Backend Services (`services/`)

```
services/
├── api-gateway/                  # API Gateway service
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.ts
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── auth-service/                 # Authentication service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── user.controller.ts
│   │   │   └── role.controller.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── user.service.ts
│   │   │   └── jwt.service.ts
│   │   ├── models/
│   │   │   ├── user.model.ts
│   │   │   └── role.model.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   └── validation.middleware.ts
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   └── user.routes.ts
│   │   ├── utils/
│   │   │   ├── password.util.ts
│   │   │   └── token.util.ts
│   │   └── index.ts
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── catalog-service/              # Product catalog service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── product.controller.ts
│   │   │   ├── category.controller.ts
│   │   │   └── inventory.controller.ts
│   │   ├── services/
│   │   │   ├── product.service.ts
│   │   │   ├── category.service.ts
│   │   │   └── inventory.service.ts
│   │   ├── models/
│   │   │   ├── product.model.ts
│   │   │   ├── category.model.ts
│   │   │   └── inventory.model.ts
│   │   ├── repositories/
│   │   │   ├── product.repository.ts
│   │   │   └── category.repository.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── search-service/               # Search and discovery service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── search.controller.ts
│   │   │   └── recommendation.controller.ts
│   │   ├── services/
│   │   │   ├── search.service.ts
│   │   │   ├── indexing.service.ts
│   │   │   └── recommendation.service.ts
│   │   ├── models/
│   │   │   └── search.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── cart-service/                 # Shopping cart service
│   ├── src/
│   │   ├── controllers/
│   │   │   └── cart.controller.ts
│   │   ├── services/
│   │   │   └── cart.service.ts
│   │   ├── models/
│   │   │   └── cart.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── order-service/                # Order management service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── order.controller.ts
│   │   │   └── fulfillment.controller.ts
│   │   ├── services/
│   │   │   ├── order.service.ts
│   │   │   ├── fulfillment.service.ts
│   │   │   └── tracking.service.ts
│   │   ├── models/
│   │   │   ├── order.model.ts
│   │   │   └── fulfillment.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── payment-service/               # Payment processing service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── payment.controller.ts
│   │   │   └── payout.controller.ts
│   │   ├── services/
│   │   │   ├── payment.service.ts
│   │   │   ├── payout.service.ts
│   │   │   └── refund.service.ts
│   │   ├── models/
│   │   │   ├── payment.model.ts
│   │   │   └── payout.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── vendor-service/                # Vendor management service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── vendor.controller.ts
│   │   │   └── performance.controller.ts
│   │   ├── services/
│   │   │   ├── vendor.service.ts
│   │   │   ├── onboarding.service.ts
│   │   │   └── performance.service.ts
│   │   ├── models/
│   │   │   ├── vendor.model.ts
│   │   │   └── performance.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── notification-service/          # Notification service
│   ├── src/
│   │   ├── controllers/
│   │   │   └── notification.controller.ts
│   │   ├── services/
│   │   │   ├── notification.service.ts
│   │   │   ├── email.service.ts
│   │   │   ├── sms.service.ts
│   │   │   └── push.service.ts
│   │   ├── models/
│   │   │   └── notification.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── review-service/                # Review and rating service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── review.controller.ts
│   │   │   └── qa.controller.ts
│   │   ├── services/
│   │   │   ├── review.service.ts
│   │   │   ├── qa.service.ts
│   │   │   └── moderation.service.ts
│   │   ├── models/
│   │   │   ├── review.model.ts
│   │   │   └── qa.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── messaging-service/             # Communication service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── chat.controller.ts
│   │   │   └── support.controller.ts
│   │   ├── services/
│   │   │   ├── chat.service.ts
│   │   │   └── support.service.ts
│   │   ├── models/
│   │   │   ├── chat.model.ts
│   │   │   └── ticket.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
├── analytics-service/             # Analytics service
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── analytics.controller.ts
│   │   │   └── reporting.controller.ts
│   │   ├── services/
│   │   │   ├── analytics.service.ts
│   │   │   ├── reporting.service.ts
│   │   │   └── metrics.service.ts
│   │   ├── models/
│   │   │   └── analytics.model.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
└── compliance-service/            # Compliance and fraud detection
    ├── src/
    │   ├── controllers/
    │   │   ├── fraud.controller.ts
    │   │   └── compliance.controller.ts
    │   ├── services/
    │   │   ├── fraud.service.ts
    │   │   ├── compliance.service.ts
    │   │   └── audit.service.ts
    │   ├── models/
    │   │   ├── fraud.model.ts
    │   │   └── audit.model.ts
    │   └── index.ts
    ├── tests/
    ├── package.json
    ├── Dockerfile
    └── README.md
```

### 2.5 Frontend Applications (`apps/`)

```
apps/
├── consumer-web/                  # Consumer web application
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   │   ├── common/
│   │   │   │   ├── Button/
│   │   │   │   ├── Input/
│   │   │   │   ├── Modal/
│   │   │   │   └── Loading/
│   │   │   ├── layout/
│   │   │   │   ├── Header/
│   │   │   │   ├── Footer/
│   │   │   │   ├── Sidebar/
│   │   │   │   └── Navigation/
│   │   │   ├── product/
│   │   │   │   ├── ProductCard/
│   │   │   │   ├── ProductDetail/
│   │   │   │   ├── ProductGallery/
│   │   │   │   └── ProductReviews/
│   │   │   ├── cart/
│   │   │   │   ├── CartItem/
│   │   │   │   ├── CartSummary/
│   │   │   │   └── CartEmpty/
│   │   │   ├── checkout/
│   │   │   │   ├── AddressForm/
│   │   │   │   ├── PaymentForm/
│   │   │   │   └── OrderSummary/
│   │   │   └── user/
│   │   │       ├── Profile/
│   │   │       ├── Orders/
│   │   │       └── Addresses/
│   │   ├── pages/                # Page components
│   │   │   ├── Home/
│   │   │   ├── Product/
│   │   │   ├── Category/
│   │   │   ├── Search/
│   │   │   ├── Cart/
│   │   │   ├── Checkout/
│   │   │   ├── Account/
│   │   │   ├── Orders/
│   │   │   └── Support/
│   │   ├── hooks/                # Custom React hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── useCart.ts
│   │   │   ├── useProducts.ts
│   │   │   └── useOrders.ts
│   │   ├── services/             # API service layer
│   │   │   ├── api.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── product.service.ts
│   │   │   ├── cart.service.ts
│   │   │   └── order.service.ts
│   │   ├── store/                # State management
│   │   │   ├── auth.store.ts
│   │   │   ├── cart.store.ts
│   │   │   ├── product.store.ts
│   │   │   └── user.store.ts
│   │   ├── utils/                # Utility functions
│   │   │   ├── formatters.ts
│   │   │   ├── validators.ts
│   │   │   └── helpers.ts
│   │   ├── styles/               # Styling
│   │   │   ├── globals.css
│   │   │   ├── components.css
│   │   │   └── themes/
│   │   ├── public/               # Static assets
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── manifest.json
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── tests/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── README.md
├── vendor-portal/                 # Vendor portal web application
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   │   ├── StatsCard/
│   │   │   │   ├── Chart/
│   │   │   │   └── Table/
│   │   │   ├── products/
│   │   │   │   ├── ProductForm/
│   │   │   │   ├── ProductList/
│   │   │   │   └── BulkUpload/
│   │   │   ├── orders/
│   │   │   │   ├── OrderList/
│   │   │   │   ├── OrderDetail/
│   │   │   │   └── Fulfillment/
│   │   │   ├── analytics/
│   │   │   │   ├── SalesChart/
│   │   │   │   ├── PerformanceMetrics/
│   │   │   │   └── Reports/
│   │   │   └── settings/
│   │   │       ├── Profile/
│   │   │       ├── Payment/
│   │   │       └── Notifications/
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   ├── Products/
│   │   │   ├── Orders/
│   │   │   ├── Analytics/
│   │   │   ├── Messages/
│   │   │   └── Settings/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── utils/
│   │   └── styles/
│   ├── tests/
│   ├── package.json
│   ├── next.config.js
│   └── README.md
└── admin-console/                 # Admin console web application
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   ├── vendors/
    │   │   ├── orders/
    │   │   ├── analytics/
    │   │   ├── compliance/
    │   │   └── settings/
    │   ├── pages/
    │   │   ├── Dashboard/
    │   │   ├── Vendors/
    │   │   ├── Orders/
    │   │   ├── Analytics/
    │   │   ├── Compliance/
    │   │   └── Settings/
    │   ├── hooks/
    │   ├── services/
    │   ├── store/
    │   └── utils/
    ├── tests/
    ├── package.json
    ├── next.config.js
    └── README.md
```

### 2.6 Mobile Applications (`mobile/`)

```
mobile/
├── consumer-mobile/               # Consumer mobile app (React Native)
│   ├── src/
│   │   ├── components/            # Reusable components
│   │   │   ├── common/
│   │   │   ├── product/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   └── user/
│   │   ├── screens/              # Screen components
│   │   │   ├── Auth/
│   │   │   ├── Home/
│   │   │   ├── Product/
│   │   │   ├── Cart/
│   │   │   ├── Checkout/
│   │   │   ├── Account/
│   │   │   ├── Orders/
│   │   │   └── Support/
│   │   ├── navigation/           # Navigation configuration
│   │   │   ├── AppNavigator.tsx
│   │   │   ├── AuthNavigator.tsx
│   │   │   └── TabNavigator.tsx
│   │   ├── services/             # API services
│   │   │   ├── api.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── product.service.ts
│   │   │   └── order.service.ts
│   │   ├── store/                # State management
│   │   │   ├── auth.store.ts
│   │   │   ├── cart.store.ts
│   │   │   └── user.store.ts
│   │   ├── utils/                # Utilities
│   │   │   ├── storage.ts
│   │   │   ├── notifications.ts
│   │   │   └── permissions.ts
│   │   ├── assets/               # Static assets
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── fonts/
│   │   └── App.tsx
│   ├── android/                  # Android-specific files
│   │   ├── app/
│   │   ├── gradle/
│   │   └── build.gradle
│   ├── ios/                      # iOS-specific files
│   │   ├── AmazonMarketplace/
│   │   └── AmazonMarketplace.xcodeproj
│   ├── tests/
│   ├── package.json
│   ├── metro.config.js
│   ├── babel.config.js
│   └── README.md
└── vendor-mobile/                 # Vendor mobile app (React Native)
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   ├── dashboard/
    │   │   ├── products/
    │   │   ├── orders/
    │   │   └── analytics/
    │   ├── screens/
    │   │   ├── Auth/
    │   │   ├── Dashboard/
    │   │   ├── Products/
    │   │   ├── Orders/
    │   │   ├── Analytics/
    │   │   └── Settings/
    │   ├── navigation/
    │   ├── services/
    │   ├── store/
    │   └── utils/
    ├── android/
    ├── ios/
    ├── tests/
    ├── package.json
    └── README.md
```

### 2.7 Development Tools (`tools/`)

```
tools/
├── scripts/                      # Build and deployment scripts
│   ├── build.sh
│   ├── deploy.sh
│   ├── test.sh
│   └── lint.sh
├── generators/                   # Code generators
│   ├── service-generator/
│   ├── component-generator/
│   └── api-generator/
├── configs/                      # Configuration files
│   ├── eslint/
│   ├── prettier/
│   ├── typescript/
│   └── jest/
└── monitoring/                   # Monitoring and observability
    ├── prometheus/
    ├── grafana/
    └── jaeger/
```

### 2.8 Testing (`tests/`)

```
tests/
├── e2e/                         # End-to-end tests
│   ├── consumer/
│   │   ├── shopping-flow.spec.ts
│   │   ├── checkout-flow.spec.ts
│   │   └── user-registration.spec.ts
│   ├── vendor/
│   │   ├── onboarding.spec.ts
│   │   ├── product-management.spec.ts
│   │   └── order-fulfillment.spec.ts
│   └── admin/
│       ├── vendor-approval.spec.ts
│       └── compliance-checks.spec.ts
├── integration/                 # Integration tests
│   ├── api/
│   ├── database/
│   └── external-services/
├── performance/                 # Performance tests
│   ├── load-tests/
│   ├── stress-tests/
│   └── benchmark-tests/
└── security/                    # Security tests
    ├── penetration-tests/
    ├── vulnerability-scans/
    └── compliance-tests/
```

---

## 3. Package.json Configuration

### 3.1 Root Package.json

```json
{
  "name": "amazon-marketplace-platform",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "services/*",
    "apps/*",
    "mobile/*",
    "shared/*",
    "tools/*"
  ],
  "scripts": {
    "build": "lerna run build",
    "test": "lerna run test",
    "lint": "lerna run lint",
    "dev": "docker-compose up -d && lerna run dev",
    "dev:services": "lerna run dev --scope=@amazon-marketplace/*-service",
    "dev:apps": "lerna run dev --scope=@amazon-marketplace/*-app",
    "dev:mobile": "lerna run dev --scope=@amazon-marketplace/*-mobile",
    "clean": "lerna clean",
    "bootstrap": "lerna bootstrap",
    "publish": "lerna publish",
    "version": "lerna version"
  },
  "devDependencies": {
    "lerna": "^6.0.0",
    "@types/node": "^18.0.0",
    "typescript": "^5.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "husky": "^8.0.0",
    "lint-staged": "^13.0.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=8.0.0"
  }
}
```

### 3.2 Lerna Configuration

```json
{
  "version": "1.0.0",
  "npmClient": "npm",
  "command": {
    "publish": {
      "ignoreChanges": ["*.md", "*.txt"],
      "message": "chore(release): publish %s"
    },
    "bootstrap": {
      "ignore": "npm-*",
      "npmClientArgs": ["--no-package-lock"]
    }
  },
  "packages": [
    "services/*",
    "apps/*",
    "mobile/*",
    "shared/*",
    "tools/*"
  ]
}
```

---

## 4. Docker Configuration

### 4.1 Docker Compose (Development)

```yaml
version: '3.8'

services:
  # Databases
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: amazon_marketplace
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  elasticsearch:
    image: elasticsearch:8.8.0
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
    ports:
      - "9200:9200"
    volumes:
      - elasticsearch_data:/usr/share/elasticsearch/data

  # Services
  api-gateway:
    build: ./services/api-gateway
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/amazon_marketplace
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis

  auth-service:
    build: ./services/auth-service
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/amazon_marketplace
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis

  # Add other services...

volumes:
  postgres_data:
  redis_data:
  elasticsearch_data:
```

---

## 5. Development Workflow

### 5.1 Getting Started

```bash
# Clone the repository
git clone <repository-url>
cd amazon-marketplace-platform

# Install dependencies
npm install

# Bootstrap the monorepo
npm run bootstrap

# Start development environment
npm run dev
```

### 5.2 Development Commands

```bash
# Start all services
npm run dev:services

# Start all web applications
npm run dev:apps

# Start mobile applications
npm run dev:mobile

# Run tests
npm run test

# Run linting
npm run lint

# Build all packages
npm run build
```

### 5.3 Service Development

```bash
# Create a new service
npm run generate:service -- --name=notification-service

# Create a new component
npm run generate:component -- --name=ProductCard --path=apps/consumer-web/src/components

# Create a new API endpoint
npm run generate:api -- --service=auth-service --endpoint=login
```

---

## 6. Deployment Structure

### 6.1 Kubernetes Manifests

```
kubernetes/
├── base/                         # Base configurations
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── secrets.yaml
│   └── ingress.yaml
├── overlays/                     # Environment-specific overlays
│   ├── dev/
│   │   ├── kustomization.yaml
│   │   ├── configmap-patch.yaml
│   │   └── ingress-patch.yaml
│   ├── staging/
│   │   ├── kustomization.yaml
│   │   ├── configmap-patch.yaml
│   │   └── ingress-patch.yaml
│   └── prod/
│       ├── kustomization.yaml
│       ├── configmap-patch.yaml
│       └── ingress-patch.yaml
└── services/                     # Service-specific manifests
    ├── api-gateway/
    ├── auth-service/
    ├── catalog-service/
    └── ...
```

### 6.2 Helm Charts

```
helm/
├── amazon-marketplace/           # Main chart
│   ├── Chart.yaml
│   ├── values.yaml
│   ├── templates/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   ├── ingress.yaml
│   │   └── configmap.yaml
│   └── charts/                   # Sub-charts
│       ├── auth-service/
│       ├── catalog-service/
│       └── ...
```

---

## 7. CI/CD Pipeline

### 7.1 GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run bootstrap
      - run: npm run test
      - run: npm run lint

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run bootstrap
      - run: npm run build

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to production
        run: |
          # Deployment steps
```

This project structure provides a comprehensive foundation for building a scalable, maintainable Amazon-style marketplace platform with clear separation of concerns, proper organization, and modern development practices.
