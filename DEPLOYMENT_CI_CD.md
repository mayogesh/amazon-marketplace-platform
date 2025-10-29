# Amazon-Style Marketplace Platform - Deployment & CI/CD

## 1. CI/CD Pipeline Overview

This document outlines the complete CI/CD pipeline setup for the Amazon-style marketplace platform, including GitHub Actions workflows, deployment scripts, and infrastructure automation.

---

## 2. GitHub Actions Workflows

### 2.1 Continuous Integration (CI) Pipeline

#### **.github/workflows/ci.yml**
```yaml
name: Continuous Integration

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

env:
  NODE_VERSION: '18'
  REGISTRY: ghcr.io
  IMAGE_NAME: amazon-marketplace-platform

jobs:
  # Lint and Type Check
  lint-and-typecheck:
    name: Lint and Type Check
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Bootstrap Lerna
        run: npm run bootstrap

      - name: Run ESLint
        run: npm run lint

      - name: Run TypeScript type check
        run: npx tsc --noEmit

  # Unit Tests
  unit-tests:
    name: Unit Tests
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: test_db
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 6379:6379

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Bootstrap Lerna
        run: npm run bootstrap

      - name: Run unit tests
        run: npm run test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test_db
          REDIS_URL: redis://localhost:6379
          NODE_ENV: test

      - name: Upload coverage reports
        uses: codecov/codecov-action@v3
        with:
          token: ${{ secrets.CODECOV_TOKEN }}

  # Integration Tests
  integration-tests:
    name: Integration Tests
    runs-on: ubuntu-latest
    needs: [lint-and-typecheck, unit-tests]
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: test_db
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 6379:6379

      elasticsearch:
        image: elasticsearch:8.8.0
        env:
          discovery.type: single-node
          xpack.security.enabled: false
          "ES_JAVA_OPTS": "-Xms512m -Xmx512m"
        options: >-
          --health-cmd "curl -f http://localhost:9200/_cluster/health || exit 1"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 9200:9200

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Bootstrap Lerna
        run: npm run bootstrap

      - name: Run integration tests
        run: npm run test:integration
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test_db
          REDIS_URL: redis://localhost:6379
          ELASTICSEARCH_URL: http://localhost:9200
          NODE_ENV: test

  # Security Scan
  security-scan:
    name: Security Scan
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run security audit
        run: npm audit --audit-level=moderate

      - name: Run Snyk security scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
        with:
          args: --severity-threshold=high

  # Build Services
  build-services:
    name: Build Services
    runs-on: ubuntu-latest
    needs: [lint-and-typecheck, unit-tests, integration-tests, security-scan]
    strategy:
      matrix:
        service: [
          'auth-service',
          'catalog-service',
          'search-service',
          'cart-service',
          'order-service',
          'payment-service',
          'vendor-service',
          'notification-service',
          'review-service',
          'messaging-service',
          'analytics-service',
          'compliance-service'
        ]
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Bootstrap Lerna
        run: npm run bootstrap

      - name: Build service
        run: |
          cd services/${{ matrix.service }}
          npm run build

      - name: Build Docker image
        run: |
          cd services/${{ matrix.service }}
          docker build -t ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.service }}:${{ github.sha }} .
          docker build -t ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.service }}:latest .

      - name: Login to Container Registry
        uses: docker/login-action@v3
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Push Docker image
        run: |
          docker push ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.service }}:${{ github.sha }}
          docker push ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.service }}:latest

  # Build Applications
  build-apps:
    name: Build Applications
    runs-on: ubuntu-latest
    needs: [lint-and-typecheck, unit-tests, integration-tests, security-scan]
    strategy:
      matrix:
        app: ['consumer-web', 'vendor-portal', 'admin-console']
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Bootstrap Lerna
        run: npm run bootstrap

      - name: Build application
        run: |
          cd apps/${{ matrix.app }}
          npm run build

      - name: Build Docker image
        run: |
          cd apps/${{ matrix.app }}
          docker build -t ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.app }}:${{ github.sha }} .
          docker build -t ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.app }}:latest .

      - name: Login to Container Registry
        uses: docker/login-action@v3
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Push Docker image
        run: |
          docker push ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.app }}:${{ github.sha }}
          docker push ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}-${{ matrix.app }}:latest
```

### 2.2 Continuous Deployment (CD) Pipeline

#### **.github/workflows/cd.yml**
```yaml
name: Continuous Deployment

on:
  push:
    branches: [main]
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to deploy to'
        required: true
        default: 'staging'
        type: choice
        options:
          - staging
          - production

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: amazon-marketplace-platform

jobs:
  # Deploy to Staging
  deploy-staging:
    name: Deploy to Staging
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' || (github.event_name == 'workflow_dispatch' && github.event.inputs.environment == 'staging')
    environment: staging
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup kubectl
        uses: azure/setup-kubectl@v3
        with:
          version: 'v1.28.0'

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Update kubeconfig
        run: |
          aws eks update-kubeconfig --region us-east-1 --name marketplace-staging

      - name: Deploy to staging
        run: |
          # Update image tags in Kubernetes manifests
          sed -i "s|:latest|:${{ github.sha }}|g" kubernetes/overlays/staging/kustomization.yaml
          
          # Apply Kubernetes manifests
          kubectl apply -k kubernetes/overlays/staging/
          
          # Wait for deployment to complete
          kubectl rollout status deployment/api-gateway -n marketplace-staging --timeout=300s
          kubectl rollout status deployment/auth-service -n marketplace-staging --timeout=300s
          kubectl rollout status deployment/catalog-service -n marketplace-staging --timeout=300s
          # ... wait for all services

      - name: Run smoke tests
        run: |
          # Wait for services to be ready
          sleep 30
          
          # Run basic health checks
          curl -f https://staging-api.marketplace.com/health || exit 1
          curl -f https://staging.marketplace.com/health || exit 1

      - name: Notify deployment
        uses: 8398a7/action-slack@v3
        with:
          status: ${{ job.status }}
          channel: '#deployments'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
        if: always()

  # Deploy to Production
  deploy-production:
    name: Deploy to Production
    runs-on: ubuntu-latest
    if: github.event_name == 'workflow_dispatch' && github.event.inputs.environment == 'production'
    environment: production
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup kubectl
        uses: azure/setup-kubectl@v3
        with:
          version: 'v1.28.0'

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Update kubeconfig
        run: |
          aws eks update-kubeconfig --region us-east-1 --name marketplace-production

      - name: Create backup
        run: |
          # Create database backup
          kubectl exec -n marketplace-production postgres-0 -- pg_dump -U postgres amazon_marketplace > backup-$(date +%Y%m%d-%H%M%S).sql
          
          # Upload backup to S3
          aws s3 cp backup-*.sql s3://marketplace-backups/production/

      - name: Deploy to production
        run: |
          # Update image tags in Kubernetes manifests
          sed -i "s|:latest|:${{ github.sha }}|g" kubernetes/overlays/production/kustomization.yaml
          
          # Apply Kubernetes manifests with blue-green deployment
          kubectl apply -k kubernetes/overlays/production/
          
          # Wait for new deployment to be ready
          kubectl rollout status deployment/api-gateway -n marketplace-production --timeout=600s
          
          # Switch traffic to new deployment
          kubectl patch service api-gateway -n marketplace-production -p '{"spec":{"selector":{"version":"'${{ github.sha }}'"}}}'

      - name: Run production tests
        run: |
          # Wait for services to be ready
          sleep 60
          
          # Run comprehensive health checks
          curl -f https://api.marketplace.com/health || exit 1
          curl -f https://marketplace.com/health || exit 1
          
          # Run critical path tests
          npm run test:e2e:production

      - name: Notify deployment
        uses: 8398a7/action-slack@v3
        with:
          status: ${{ job.status }}
          channel: '#deployments'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
        if: always()

  # Rollback on failure
  rollback:
    name: Rollback Deployment
    runs-on: ubuntu-latest
    if: failure()
    needs: [deploy-staging, deploy-production]
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup kubectl
        uses: azure/setup-kubectl@v3
        with:
          version: 'v1.28.0'

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Rollback deployment
        run: |
          # Rollback to previous version
          kubectl rollout undo deployment/api-gateway -n marketplace-production
          kubectl rollout undo deployment/auth-service -n marketplace-production
          # ... rollback all services

      - name: Notify rollback
        uses: 8398a7/action-slack@v3
        with:
          status: 'failure'
          channel: '#deployments'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### 2.3 Security and Compliance Pipeline

#### **.github/workflows/security.yml**
```yaml
name: Security and Compliance

on:
  schedule:
    - cron: '0 2 * * 1' # Weekly on Monday at 2 AM
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  # Dependency vulnerability scan
  dependency-scan:
    name: Dependency Vulnerability Scan
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run npm audit
        run: npm audit --audit-level=moderate

      - name: Run Snyk scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
        with:
          args: --severity-threshold=high --json-file-output=snyk-results.json

      - name: Upload Snyk results
        uses: actions/upload-artifact@v3
        with:
          name: snyk-results
          path: snyk-results.json

  # Container security scan
  container-scan:
    name: Container Security Scan
    runs-on: ubuntu-latest
    strategy:
      matrix:
        service: [
          'auth-service',
          'catalog-service',
          'search-service',
          'cart-service',
          'order-service',
          'payment-service'
        ]
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Build Docker image
        run: |
          cd services/${{ matrix.service }}
          docker build -t ${{ matrix.service }}:latest .

      - name: Run Trivy vulnerability scanner
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: '${{ matrix.service }}:latest'
          format: 'sarif'
          output: 'trivy-results.sarif'

      - name: Upload Trivy scan results
        uses: github/codeql-action/upload-sarif@v2
        with:
          sarif_file: 'trivy-results.sarif'

  # Code quality and security analysis
  code-analysis:
    name: Code Quality Analysis
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run SonarCloud Scan
        uses: SonarSource/sonarcloud-github-action@master
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}

  # Compliance check
  compliance-check:
    name: Compliance Check
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Run OWASP ZAP baseline scan
        uses: zaproxy/action-baseline@v0.7.0
        with:
          target: 'https://staging-api.marketplace.com'
          rules_file_name: '.zap/rules.tsv'
          cmd_options: '-a'

      - name: Upload ZAP results
        uses: actions/upload-artifact@v3
        with:
          name: zap-results
          path: zap-results.json
```

---

## 3. Deployment Scripts

### 3.1 Build Scripts

#### **scripts/build/build-all.sh**
```bash
#!/bin/bash

# Build all services and applications
set -e

echo "🚀 Building Amazon Marketplace Platform..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

print_status "Installing dependencies..."
npm ci

print_status "Bootstrapping Lerna workspace..."
npm run bootstrap

print_status "Running linting..."
npm run lint

print_status "Running tests..."
npm run test

print_status "Building shared libraries..."
cd shared/types && npm run build && cd ../..
cd shared/utils && npm run build && cd ../..
cd shared/constants && npm run build && cd ../..

print_status "Building services..."
SERVICES=(
    "auth-service"
    "catalog-service"
    "search-service"
    "cart-service"
    "order-service"
    "payment-service"
    "vendor-service"
    "notification-service"
    "review-service"
    "messaging-service"
    "analytics-service"
    "compliance-service"
)

for service in "${SERVICES[@]}"; do
    print_status "Building $service..."
    cd "services/$service"
    npm run build
    cd ../..
done

print_status "Building applications..."
APPS=(
    "consumer-web"
    "vendor-portal"
    "admin-console"
)

for app in "${APPS[@]}"; do
    print_status "Building $app..."
    cd "apps/$app"
    npm run build
    cd ../..
done

print_status "Building mobile applications..."
cd mobile/consumer-mobile
npm run build:android
npm run build:ios
cd ../..

cd mobile/vendor-mobile
npm run build:android
npm run build:ios
cd ../..

print_status "✅ Build completed successfully!"

# Generate build report
print_status "Generating build report..."
echo "Build Report - $(date)" > build-report.txt
echo "================================" >> build-report.txt
echo "" >> build-report.txt
echo "Services built:" >> build-report.txt
for service in "${SERVICES[@]}"; do
    echo "  ✓ $service" >> build-report.txt
done
echo "" >> build-report.txt
echo "Applications built:" >> build-report.txt
for app in "${APPS[@]}"; do
    echo "  ✓ $app" >> build-report.txt
done
echo "" >> build-report.txt
echo "Mobile apps built:" >> build-report.txt
echo "  ✓ consumer-mobile (Android & iOS)" >> build-report.txt
echo "  ✓ vendor-mobile (Android & iOS)" >> build-report.txt

print_status "Build report saved to build-report.txt"
```

#### **scripts/build/build-service.sh**
```bash
#!/bin/bash

# Build a specific service
set -e

SERVICE_NAME=$1

if [ -z "$SERVICE_NAME" ]; then
    echo "Usage: $0 <service-name>"
    echo "Available services:"
    ls services/
    exit 1
fi

if [ ! -d "services/$SERVICE_NAME" ]; then
    echo "Error: Service '$SERVICE_NAME' not found"
    exit 1
fi

echo "🔨 Building service: $SERVICE_NAME"

# Build shared dependencies first
echo "Building shared dependencies..."
cd shared/types && npm run build && cd ../..
cd shared/utils && npm run build && cd ../..
cd shared/constants && npm run build && cd ../..

# Build the service
echo "Building $SERVICE_NAME..."
cd "services/$SERVICE_NAME"
npm run build

echo "✅ Service $SERVICE_NAME built successfully!"
```

### 3.2 Deployment Scripts

#### **scripts/deploy/deploy-staging.sh**
```bash
#!/bin/bash

# Deploy to staging environment
set -e

echo "🚀 Deploying to staging environment..."

# Configuration
NAMESPACE="marketplace-staging"
REGISTRY="ghcr.io"
IMAGE_NAME="amazon-marketplace-platform"
VERSION=${1:-latest}

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if kubectl is available
if ! command -v kubectl &> /dev/null; then
    print_error "kubectl is not installed. Please install kubectl and try again."
    exit 1
fi

# Check if we can connect to the cluster
if ! kubectl cluster-info &> /dev/null; then
    print_error "Cannot connect to Kubernetes cluster. Please check your kubeconfig."
    exit 1
fi

# Check if namespace exists
if ! kubectl get namespace $NAMESPACE &> /dev/null; then
    print_status "Creating namespace $NAMESPACE..."
    kubectl create namespace $NAMESPACE
fi

# Update image tags in kustomization
print_status "Updating image tags to version $VERSION..."
sed -i.bak "s|:latest|:$VERSION|g" kubernetes/overlays/staging/kustomization.yaml

# Apply Kubernetes manifests
print_status "Applying Kubernetes manifests..."
kubectl apply -k kubernetes/overlays/staging/

# Wait for deployments to be ready
print_status "Waiting for deployments to be ready..."
SERVICES=(
    "api-gateway"
    "auth-service"
    "catalog-service"
    "search-service"
    "cart-service"
    "order-service"
    "payment-service"
    "vendor-service"
    "notification-service"
    "review-service"
    "messaging-service"
    "analytics-service"
    "compliance-service"
)

for service in "${SERVICES[@]}"; do
    print_status "Waiting for $service to be ready..."
    kubectl rollout status deployment/$service -n $NAMESPACE --timeout=300s
done

# Wait for applications
print_status "Waiting for applications to be ready..."
APPS=(
    "consumer-web"
    "vendor-portal"
    "admin-console"
)

for app in "${APPS[@]}"; do
    print_status "Waiting for $app to be ready..."
    kubectl rollout status deployment/$app -n $NAMESPACE --timeout=300s
done

# Run health checks
print_status "Running health checks..."
sleep 30

# Check API Gateway
if curl -f https://staging-api.marketplace.com/health > /dev/null 2>&1; then
    print_status "✅ API Gateway is healthy"
else
    print_error "❌ API Gateway health check failed"
    exit 1
fi

# Check Consumer Web App
if curl -f https://staging.marketplace.com/health > /dev/null 2>&1; then
    print_status "✅ Consumer Web App is healthy"
else
    print_error "❌ Consumer Web App health check failed"
    exit 1
fi

# Check Vendor Portal
if curl -f https://staging-vendor.marketplace.com/health > /dev/null 2>&1; then
    print_status "✅ Vendor Portal is healthy"
else
    print_error "❌ Vendor Portal health check failed"
    exit 1
fi

print_status "🎉 Deployment to staging completed successfully!"

# Show deployment status
print_status "Deployment Status:"
kubectl get pods -n $NAMESPACE
kubectl get services -n $NAMESPACE

# Send notification
if [ ! -z "$SLACK_WEBHOOK" ]; then
    curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"✅ Staging deployment completed successfully! Version: $VERSION\"}" \
        $SLACK_WEBHOOK
fi
```

#### **scripts/deploy/deploy-production.sh**
```bash
#!/bin/bash

# Deploy to production environment
set -e

echo "🚀 Deploying to production environment..."

# Configuration
NAMESPACE="marketplace-production"
REGISTRY="ghcr.io"
IMAGE_NAME="amazon-marketplace-platform"
VERSION=${1:-latest}

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Confirmation prompt
echo "⚠️  You are about to deploy to PRODUCTION environment!"
echo "Version: $VERSION"
echo "Namespace: $NAMESPACE"
echo ""
read -p "Are you sure you want to continue? (yes/no): " confirm

if [ "$confirm" != "yes" ]; then
    print_warning "Deployment cancelled by user"
    exit 0
fi

# Check if kubectl is available
if ! command -v kubectl &> /dev/null; then
    print_error "kubectl is not installed. Please install kubectl and try again."
    exit 1
fi

# Check if we can connect to the cluster
if ! kubectl cluster-info &> /dev/null; then
    print_error "Cannot connect to Kubernetes cluster. Please check your kubeconfig."
    exit 1
fi

# Create database backup
print_status "Creating database backup..."
BACKUP_FILE="backup-$(date +%Y%m%d-%H%M%S).sql"
kubectl exec -n $NAMESPACE postgres-0 -- pg_dump -U postgres amazon_marketplace > $BACKUP_FILE

# Upload backup to S3
if command -v aws &> /dev/null; then
    print_status "Uploading backup to S3..."
    aws s3 cp $BACKUP_FILE s3://marketplace-backups/production/
    print_status "Backup uploaded: s3://marketplace-backups/production/$BACKUP_FILE"
else
    print_warning "AWS CLI not found. Backup saved locally: $BACKUP_FILE"
fi

# Update image tags in kustomization
print_status "Updating image tags to version $VERSION..."
sed -i.bak "s|:latest|:$VERSION|g" kubernetes/overlays/production/kustomization.yaml

# Apply Kubernetes manifests
print_status "Applying Kubernetes manifests..."
kubectl apply -k kubernetes/overlays/production/

# Wait for deployments to be ready
print_status "Waiting for deployments to be ready..."
SERVICES=(
    "api-gateway"
    "auth-service"
    "catalog-service"
    "search-service"
    "cart-service"
    "order-service"
    "payment-service"
    "vendor-service"
    "notification-service"
    "review-service"
    "messaging-service"
    "analytics-service"
    "compliance-service"
)

for service in "${SERVICES[@]}"; do
    print_status "Waiting for $service to be ready..."
    kubectl rollout status deployment/$service -n $NAMESPACE --timeout=600s
done

# Wait for applications
print_status "Waiting for applications to be ready..."
APPS=(
    "consumer-web"
    "vendor-portal"
    "admin-console"
)

for app in "${APPS[@]}"; do
    print_status "Waiting for $app to be ready..."
    kubectl rollout status deployment/$app -n $NAMESPACE --timeout=600s
done

# Run comprehensive health checks
print_status "Running comprehensive health checks..."
sleep 60

# Check API Gateway
if curl -f https://api.marketplace.com/health > /dev/null 2>&1; then
    print_status "✅ API Gateway is healthy"
else
    print_error "❌ API Gateway health check failed"
    exit 1
fi

# Check Consumer Web App
if curl -f https://marketplace.com/health > /dev/null 2>&1; then
    print_status "✅ Consumer Web App is healthy"
else
    print_error "❌ Consumer Web App health check failed"
    exit 1
fi

# Check Vendor Portal
if curl -f https://vendor.marketplace.com/health > /dev/null 2>&1; then
    print_status "✅ Vendor Portal is healthy"
else
    print_error "❌ Vendor Portal health check failed"
    exit 1
fi

# Run critical path tests
print_status "Running critical path tests..."
npm run test:e2e:production

print_status "🎉 Deployment to production completed successfully!"

# Show deployment status
print_status "Deployment Status:"
kubectl get pods -n $NAMESPACE
kubectl get services -n $NAMESPACE

# Send notification
if [ ! -z "$SLACK_WEBHOOK" ]; then
    curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"✅ Production deployment completed successfully! Version: $VERSION\"}" \
        $SLACK_WEBHOOK
fi
```

### 3.3 Rollback Scripts

#### **scripts/deploy/rollback.sh**
```bash
#!/bin/bash

# Rollback deployment
set -e

ENVIRONMENT=${1:-staging}
NAMESPACE="marketplace-$ENVIRONMENT"

echo "🔄 Rolling back deployment in $ENVIRONMENT environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if kubectl is available
if ! command -v kubectl &> /dev/null; then
    print_error "kubectl is not installed. Please install kubectl and try again."
    exit 1
fi

# Check if we can connect to the cluster
if ! kubectl cluster-info &> /dev/null; then
    print_error "Cannot connect to Kubernetes cluster. Please check your kubeconfig."
    exit 1
fi

# Confirmation prompt
echo "⚠️  You are about to rollback the $ENVIRONMENT environment!"
echo "Namespace: $NAMESPACE"
echo ""
read -p "Are you sure you want to continue? (yes/no): " confirm

if [ "$confirm" != "yes" ]; then
    print_warning "Rollback cancelled by user"
    exit 0
fi

# Rollback all deployments
print_status "Rolling back deployments..."

SERVICES=(
    "api-gateway"
    "auth-service"
    "catalog-service"
    "search-service"
    "cart-service"
    "order-service"
    "payment-service"
    "vendor-service"
    "notification-service"
    "review-service"
    "messaging-service"
    "analytics-service"
    "compliance-service"
)

for service in "${SERVICES[@]}"; do
    print_status "Rolling back $service..."
    kubectl rollout undo deployment/$service -n $NAMESPACE
done

# Rollback applications
print_status "Rolling back applications..."
APPS=(
    "consumer-web"
    "vendor-portal"
    "admin-console"
)

for app in "${APPS[@]}"; do
    print_status "Rolling back $app..."
    kubectl rollout undo deployment/$app -n $NAMESPACE
done

# Wait for rollback to complete
print_status "Waiting for rollback to complete..."
for service in "${SERVICES[@]}"; do
    kubectl rollout status deployment/$service -n $NAMESPACE --timeout=300s
done

for app in "${APPS[@]}"; do
    kubectl rollout status deployment/$app -n $NAMESPACE --timeout=300s
done

print_status "🎉 Rollback completed successfully!"

# Show deployment status
print_status "Deployment Status:"
kubectl get pods -n $NAMESPACE

# Send notification
if [ ! -z "$SLACK_WEBHOOK" ]; then
    curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"🔄 Rollback completed in $ENVIRONMENT environment\"}" \
        $SLACK_WEBHOOK
fi
```

---

## 4. Kubernetes Manifests

### 4.1 Base Configuration

#### **kubernetes/base/kustomization.yaml**
```yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - namespace.yaml
  - configmap.yaml
  - secrets.yaml
  - api-gateway.yaml
  - auth-service.yaml
  - catalog-service.yaml
  - search-service.yaml
  - cart-service.yaml
  - order-service.yaml
  - payment-service.yaml
  - vendor-service.yaml
  - notification-service.yaml
  - review-service.yaml
  - messaging-service.yaml
  - analytics-service.yaml
  - compliance-service.yaml
  - consumer-web.yaml
  - vendor-portal.yaml
  - admin-console.yaml
  - ingress.yaml

commonLabels:
  app.kubernetes.io/name: amazon-marketplace-platform
  app.kubernetes.io/version: "1.0.0"

images:
  - name: api-gateway
    newTag: latest
  - name: auth-service
    newTag: latest
  - name: catalog-service
    newTag: latest
  - name: search-service
    newTag: latest
  - name: cart-service
    newTag: latest
  - name: order-service
    newTag: latest
  - name: payment-service
    newTag: latest
  - name: vendor-service
    newTag: latest
  - name: notification-service
    newTag: latest
  - name: review-service
    newTag: latest
  - name: messaging-service
    newTag: latest
  - name: analytics-service
    newTag: latest
  - name: compliance-service
    newTag: latest
  - name: consumer-web
    newTag: latest
  - name: vendor-portal
    newTag: latest
  - name: admin-console
    newTag: latest
```

#### **kubernetes/base/namespace.yaml**
```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: marketplace
  labels:
    name: marketplace
    app.kubernetes.io/name: amazon-marketplace-platform
```

#### **kubernetes/base/configmap.yaml**
```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: marketplace-config
  namespace: marketplace
data:
  NODE_ENV: "production"
  API_VERSION: "v1"
  LOG_LEVEL: "info"
  RATE_LIMIT_WINDOW_MS: "900000"
  RATE_LIMIT_MAX_REQUESTS: "100"
  CACHE_TTL_USER: "3600"
  CACHE_TTL_PRODUCT: "1800"
  CACHE_TTL_CART: "86400"
  CACHE_TTL_SESSION: "7200"
```

### 4.2 Service Deployments

#### **kubernetes/base/auth-service.yaml**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: auth-service
  namespace: marketplace
  labels:
    app: auth-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: auth-service
  template:
    metadata:
      labels:
        app: auth-service
    spec:
      containers:
      - name: auth-service
        image: ghcr.io/amazon-marketplace-platform/auth-service:latest
        ports:
        - containerPort: 3001
        env:
        - name: NODE_ENV
          valueFrom:
            configMapKeyRef:
              name: marketplace-config
              key: NODE_ENV
        - name: PORT
          value: "3001"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: marketplace-secrets
              key: database-url
        - name: REDIS_URL
          valueFrom:
            secretKeyRef:
              name: marketplace-secrets
              key: redis-url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: marketplace-secrets
              key: jwt-secret
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: auth-service
  namespace: marketplace
spec:
  selector:
    app: auth-service
  ports:
  - port: 3001
    targetPort: 3001
  type: ClusterIP
```

### 4.3 Environment-Specific Overlays

#### **kubernetes/overlays/staging/kustomization.yaml**
```yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

namespace: marketplace-staging

resources:
  - ../../base

patchesStrategicMerge:
  - configmap-patch.yaml
  - ingress-patch.yaml

images:
  - name: api-gateway
    newTag: latest
  - name: auth-service
    newTag: latest
  - name: catalog-service
    newTag: latest
  - name: search-service
    newTag: latest
  - name: cart-service
    newTag: latest
  - name: order-service
    newTag: latest
  - name: payment-service
    newTag: latest
  - name: vendor-service
    newTag: latest
  - name: notification-service
    newTag: latest
  - name: review-service
    newTag: latest
  - name: messaging-service
    newTag: latest
  - name: analytics-service
    newTag: latest
  - name: compliance-service
    newTag: latest
  - name: consumer-web
    newTag: latest
  - name: vendor-portal
    newTag: latest
  - name: admin-console
    newTag: latest
```

#### **kubernetes/overlays/production/kustomization.yaml**
```yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

namespace: marketplace-production

resources:
  - ../../base

patchesStrategicMerge:
  - configmap-patch.yaml
  - ingress-patch.yaml
  - hpa-patch.yaml

images:
  - name: api-gateway
    newTag: latest
  - name: auth-service
    newTag: latest
  - name: catalog-service
    newTag: latest
  - name: search-service
    newTag: latest
  - name: cart-service
    newTag: latest
  - name: order-service
    newTag: latest
  - name: payment-service
    newTag: latest
  - name: vendor-service
    newTag: latest
  - name: notification-service
    newTag: latest
  - name: review-service
    newTag: latest
  - name: messaging-service
    newTag: latest
  - name: analytics-service
    newTag: latest
  - name: compliance-service
    newTag: latest
  - name: consumer-web
    newTag: latest
  - name: vendor-portal
    newTag: latest
  - name: admin-console
    newTag: latest
```

---

## 5. Monitoring and Observability

### 5.1 Prometheus Configuration

#### **monitoring/prometheus-config.yaml**
```yaml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  - "rules/*.yml"

scrape_configs:
  - job_name: 'kubernetes-pods'
    kubernetes_sd_configs:
      - role: pod
    relabel_configs:
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
        action: keep
        regex: true
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_path]
        action: replace
        target_label: __metrics_path__
        regex: (.+)
      - source_labels: [__address__, __meta_kubernetes_pod_annotation_prometheus_io_port]
        action: replace
        regex: ([^:]+)(?::\d+)?;(\d+)
        replacement: $1:$2
        target_label: __address__
      - action: labelmap
        regex: __meta_kubernetes_pod_label_(.+)
      - source_labels: [__meta_kubernetes_namespace]
        action: replace
        target_label: kubernetes_namespace
      - source_labels: [__meta_kubernetes_pod_name]
        action: replace
        target_label: kubernetes_pod_name

  - job_name: 'marketplace-services'
    static_configs:
      - targets: ['api-gateway:3000', 'auth-service:3001', 'catalog-service:3002']
    metrics_path: /metrics
    scrape_interval: 30s
```

### 5.2 Grafana Dashboards

#### **monitoring/grafana-dashboard.json**
```json
{
  "dashboard": {
    "id": null,
    "title": "Marketplace Platform Dashboard",
    "tags": ["marketplace"],
    "timezone": "browser",
    "panels": [
      {
        "title": "Request Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])",
            "legendFormat": "{{service}}"
          }
        ]
      },
      {
        "title": "Response Time",
        "type": "graph",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))",
            "legendFormat": "95th percentile"
          }
        ]
      },
      {
        "title": "Error Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(http_requests_total{status=~\"5..\"}[5m])",
            "legendFormat": "{{service}}"
          }
        ]
      },
      {
        "title": "Active Users",
        "type": "singlestat",
        "targets": [
          {
            "expr": "sum(active_users)",
            "legendFormat": "Active Users"
          }
        ]
      }
    ]
  }
}
```

---

## 6. Infrastructure as Code

### 6.1 Terraform Configuration

#### **terraform/main.tf**
```hcl
terraform {
  required_version = ">= 1.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

provider "kubernetes" {
  host                   = module.eks.cluster_endpoint
  cluster_ca_certificate = base64decode(module.eks.cluster_certificate_authority_data)
  token                  = data.aws_eks_cluster_auth.cluster.token
}

data "aws_eks_cluster_auth" "cluster" {
  name = module.eks.cluster_name
}

# VPC
module "vpc" {
  source = "terraform-aws-modules/vpc/aws"
  
  name = "${var.project_name}-vpc"
  cidr = var.vpc_cidr
  
  azs             = var.availability_zones
  private_subnets = var.private_subnets
  public_subnets  = var.public_subnets
  
  enable_nat_gateway = true
  enable_vpn_gateway = false
  
  tags = {
    Terraform = "true"
    Environment = var.environment
  }
}

# EKS Cluster
module "eks" {
  source = "terraform-aws-modules/eks/aws"
  
  cluster_name    = "${var.project_name}-cluster"
  cluster_version = var.kubernetes_version
  
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets
  
  node_groups = {
    main = {
      desired_capacity = var.node_desired_capacity
      max_capacity     = var.node_max_capacity
      min_capacity     = var.node_min_capacity
      
      instance_types = var.node_instance_types
      
      k8s_labels = {
        Environment = var.environment
        NodeGroup   = "main"
      }
    }
  }
  
  tags = {
    Environment = var.environment
  }
}

# RDS PostgreSQL
resource "aws_db_instance" "postgres" {
  identifier = "${var.project_name}-postgres"
  
  engine         = "postgres"
  engine_version = "15.4"
  instance_class = var.db_instance_class
  
  allocated_storage     = var.db_allocated_storage
  max_allocated_storage = var.db_max_allocated_storage
  storage_type          = "gp3"
  storage_encrypted     = true
  
  db_name  = "amazon_marketplace"
  username = var.db_username
  password = var.db_password
  
  vpc_security_group_ids = [aws_security_group.rds.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name
  
  backup_retention_period = var.db_backup_retention_period
  backup_window          = "03:00-04:00"
  maintenance_window     = "sun:04:00-sun:05:00"
  
  skip_final_snapshot = var.environment != "production"
  
  tags = {
    Name        = "${var.project_name}-postgres"
    Environment = var.environment
  }
}

# ElastiCache Redis
resource "aws_elasticache_subnet_group" "main" {
  name       = "${var.project_name}-cache-subnet"
  subnet_ids = module.vpc.private_subnets
}

resource "aws_elasticache_replication_group" "redis" {
  replication_group_id       = "${var.project_name}-redis"
  description                = "Redis cluster for marketplace"
  
  node_type                  = var.redis_node_type
  port                       = 6379
  parameter_group_name       = "default.redis7"
  
  num_cache_clusters         = var.redis_num_cache_nodes
  
  subnet_group_name          = aws_elasticache_subnet_group.main.name
  security_group_ids         = [aws_security_group.redis.id]
  
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  
  tags = {
    Name        = "${var.project_name}-redis"
    Environment = var.environment
  }
}

# S3 Bucket for file storage
resource "aws_s3_bucket" "marketplace_storage" {
  bucket = "${var.project_name}-storage-${random_string.bucket_suffix.result}"
  
  tags = {
    Name        = "${var.project_name}-storage"
    Environment = var.environment
  }
}

resource "random_string" "bucket_suffix" {
  length  = 8
  special = false
  upper   = false
}

resource "aws_s3_bucket_versioning" "marketplace_storage" {
  bucket = aws_s3_bucket.marketplace_storage.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "marketplace_storage" {
  bucket = aws_s3_bucket.marketplace_storage.id
  
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# Security Groups
resource "aws_security_group" "rds" {
  name_prefix = "${var.project_name}-rds"
  vpc_id      = module.vpc.vpc_id
  
  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = module.vpc.private_subnets_cidr_blocks
  }
  
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
  
  tags = {
    Name = "${var.project_name}-rds-sg"
  }
}

resource "aws_security_group" "redis" {
  name_prefix = "${var.project_name}-redis"
  vpc_id      = module.vpc.vpc_id
  
  ingress {
    from_port   = 6379
    to_port     = 6379
    protocol    = "tcp"
    cidr_blocks = module.vpc.private_subnets_cidr_blocks
  }
  
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
  
  tags = {
    Name = "${var.project_name}-redis-sg"
  }
}

# Outputs
output "cluster_endpoint" {
  description = "Endpoint for EKS control plane"
  value       = module.eks.cluster_endpoint
}

output "cluster_security_group_id" {
  description = "Security group ids attached to the cluster control plane"
  value       = module.eks.cluster_security_group_id
}

output "cluster_iam_role_name" {
  description = "IAM role name associated with EKS cluster"
  value       = module.eks.cluster_iam_role_name
}

output "cluster_certificate_authority_data" {
  description = "Base64 encoded certificate data required to communicate with the cluster"
  value       = module.eks.cluster_certificate_authority_data
}

output "db_endpoint" {
  description = "RDS instance endpoint"
  value       = aws_db_instance.postgres.endpoint
}

output "redis_endpoint" {
  description = "Redis cluster endpoint"
  value       = aws_elasticache_replication_group.redis.primary_endpoint_address
}

output "s3_bucket_name" {
  description = "S3 bucket name for file storage"
  value       = aws_s3_bucket.marketplace_storage.bucket
}
```

This comprehensive CI/CD and deployment setup provides:

1. **Complete GitHub Actions workflows** for CI/CD
2. **Automated testing** including unit, integration, and security tests
3. **Docker containerization** for all services and applications
4. **Kubernetes deployment** with proper resource management
5. **Environment-specific configurations** for staging and production
6. **Rollback capabilities** for quick recovery
7. **Monitoring and observability** with Prometheus and Grafana
8. **Infrastructure as Code** with Terraform
9. **Security scanning** and compliance checks
10. **Automated notifications** for deployment status

The deployment pipeline ensures reliable, secure, and scalable deployments across all environments while maintaining high availability and quick recovery capabilities.
