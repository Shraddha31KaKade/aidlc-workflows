# Application Design - E-Commerce Website

## Executive Summary

This document consolidates the complete application design for the E-Commerce website, including component architecture, service layer design, and system dependencies.

**Architecture Style**: Domain-Driven Design with Layered Architecture  
**Frontend**: Feature-based React components with Next.js App Router  
**Backend**: RESTful API with domain services  
**Database**: PostgreSQL with Prisma ORM  
**Authentication**: Middleware-based JWT authentication  

---

## 1. System Architecture Overview

### Layered Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
│         React Components + Next.js Pages (10 pages)         │
│              Feature-based organization                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER                               │
│         Next.js API Routes (15 RESTful endpoints)           │
│           Resource-based routing with HTTP methods          │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    MIDDLEWARE LAYER                          │
│      Auth Middleware + Admin Middleware + Error Handler     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                             │
│         Domain Services (5 services)                         │
│         Business Logic + Transaction Coordination           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     DATA LAYER                               │
│         Prisma ORM + PostgreSQL (6 models)                  │
└─────────────────────────────────────────────────────────────┘
```

### Key Architectural Decisions

1. **Feature-Based Frontend Organization**
   - Components grouped by feature (auth/, products/, cart/, orders/)
   - Promotes cohesion and maintainability
   - Clear feature boundaries

2. **RESTful Resource-Based API**
   - Resources: /api/auth, /api/products, /api/cart, /api/orders
   - HTTP methods for operations (GET, POST, PUT, DELETE)
   - Standard REST conventions

3. **Domain-Driven Service Layer**
   - Services organized around business domains
   - Rich domain models with business logic
   - Clear bounded contexts

4. **React Context for State Management**
   - Built-in Context API for global state
   - Auth context for user session
   - Cart context for shopping cart

5. **Middleware-Based Authentication**
   - Auth middleware verifies JWT tokens
   - Admin middleware checks role
   - Centralized authentication logic

6. **Service Layer Database Access**
   - All Prisma operations through services
   - No direct database access from API routes
   - Transaction coordination in services

7. **Dual-Layer Validation**
   - Client-side validation for UX
   - Server-side validation for security
   - Consistent validation rules

8. **Centralized Error Handling**
   - Global error middleware
   - Consistent error responses
   - Error logging and monitoring

---

## 2. Component Inventory

### 2.1 Presentation Layer (36 components)

**Pages (10)**:
- HomePage, LoginPage, RegisterPage, ProductsPage, ProductDetailsPage
- CartPage, CheckoutPage, OrdersPage
- AdminProductsPage, AdminOrdersPage

**Feature Components (18)**:
- Auth: LoginForm, RegisterForm, AuthGuard
- Products: ProductCard, ProductGrid, ProductSearch, ProductFilters, ProductSort, ProductForm
- Cart: CartItem, CartSummary, QuantitySelector
- Orders: OrderCard, OrderDetails, OrderStatusBadge, ShippingAddressForm
- Shared: Layout, Header

**Shared Components (8)**:
- Navigation, Button, Input, Modal, LoadingSpinner, ErrorMessage

### 2.2 API Layer (15 endpoints)

**Authentication (4)**:
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me

**Products (5)**:
- GET /api/products
- GET /api/products/[id]
- POST /api/products (Admin)
- PUT /api/products/[id] (Admin)
- DELETE /api/products/[id] (Admin)

**Cart (4)**:
- GET /api/cart
- POST /api/cart/items
- PUT /api/cart/items/[id]
- DELETE /api/cart/items/[id]

**Orders (3)**:
- GET /api/orders
- GET /api/orders/[id]
- POST /api/orders
- PUT /api/orders/[id]/status (Admin)

**Upload (1)**:
- POST /api/upload/image

### 2.3 Service Layer (5 services)

1. **AuthService** - Authentication and authorization
2. **ProductService** - Product catalog management
3. **CartService** - Shopping cart operations
4. **OrderService** - Order lifecycle management
5. **ImageService** - Image upload and storage

### 2.4 Data Layer (6 models)

1. **User** - User accounts
2. **Product** - Product catalog
3. **Cart** - Shopping carts
4. **CartItem** - Cart line items
5. **Order** - Customer orders
6. **OrderItem** - Order line items

### 2.5 Utilities (11 modules)

**Middleware (3)**: authMiddleware, adminMiddleware, errorMiddleware  
**Validators (4)**: authValidator, productValidator, cartValidator, orderValidator  
**Utilities (4)**: jwt, password, prisma, cloudStorage  

**Total Components**: 73

---

## 3. Service Layer Architecture

### 3.1 Service Responsibilities

#### AuthService
- User registration with password hashing
- User authentication and JWT generation
- Token validation and user retrieval
- Role-based access control

#### ProductService
- Product CRUD operations
- Product search and filtering
- Stock level management
- Image upload coordination

#### CartService
- Cart item management
- Cart total calculations
- Stock validation
- Cart persistence

#### OrderService
- Order creation with transaction coordination
- Stock deduction during order placement
- Order retrieval and filtering
- Order status management

#### ImageService
- Image upload to cloud storage
- Image URL generation
- Image deletion
- File validation

### 3.2 Service Interaction Patterns

**Order Creation Flow** (Complex Transaction):
```
1. OrderService.createOrder()
   ├─> CartService.validateCartStock()
   ├─> CartService.getCart()
   ├─> ProductService.decrementStock() (for each item)
   ├─> Create Order + OrderItems
   └─> CartService.clearCart()
   
   All within Prisma transaction for atomicity
```

**Product Deletion Flow** (Cascading Operations):
```
1. ProductService.deleteProduct()
   ├─> Check product exists
   ├─> Remove from active carts
   ├─> ImageService.deleteImage()
   └─> Delete product record
```

### 3.3 Transaction Management

**Atomic Operations**:
- Order creation (order + items + stock updates + cart clear)
- Product deletion (product + cart cleanup + image delete)

**Prisma Transactions**:
```typescript
await prisma.$transaction(async (tx) => {
  // Multiple operations that must succeed or fail together
});
```

---

## 4. Data Flow Architecture

### 4.1 Request Flow

```
User Action (Browser)
    ↓
React Component
    ↓
API Call (fetch/axios)
    ↓
Next.js API Route
    ↓
Middleware (auth/admin/error)
    ↓
Service Layer (business logic)
    ↓
Prisma Client (database)
    ↓
PostgreSQL Database
```

### 4.2 Authentication Flow

```
1. User submits login credentials
    ↓
2. POST /api/auth/login
    ↓
3. AuthService.login()
    ├─> Validate credentials
    ├─> Generate JWT token
    └─> Set HttpOnly cookie
    ↓
4. Return user + token
    ↓
5. Client stores user in Context
    ↓
6. Subsequent requests include cookie
    ↓
7. authMiddleware validates token
    ↓
8. Request proceeds with user attached
```

### 4.3 Shopping Flow

```
1. Browse Products
   GET /api/products → ProductService.getAllProducts()

2. View Product Details
   GET /api/products/[id] → ProductService.getProductById()

3. Add to Cart
   POST /api/cart/items → CartService.addItem()
   ├─> Validate stock
   └─> Create/update cart item

4. Update Cart
   PUT /api/cart/items/[id] → CartService.updateItemQuantity()
   ├─> Validate stock
   └─> Update quantity

5. Checkout
   POST /api/orders → OrderService.createOrder()
   ├─> Validate cart stock
   ├─> Create order
   ├─> Deduct stock
   └─> Clear cart

6. View Orders
   GET /api/orders → OrderService.getOrdersByUser()
```

---

## 5. Security Architecture

### 5.1 Authentication & Authorization

**JWT Token Strategy**:
- Tokens stored in HttpOnly cookies (XSS protection)
- 7-day expiration
- Includes user ID and role
- Validated on every protected request

**Middleware Chain**:
```
Request → authMiddleware → adminMiddleware (if needed) → Route Handler
```

**Role-Based Access Control**:
- Customer: Browse, cart, checkout, view own orders
- Admin: All customer features + product management + all orders

### 5.2 Input Validation

**Dual-Layer Validation**:
1. **Client-Side**: Immediate feedback, better UX
2. **Server-Side**: Security enforcement, cannot be bypassed

**Validation Points**:
- API routes: Request body validation
- Services: Business rule validation
- Database: Schema constraints

### 5.3 Security Baseline Compliance

**15 Mandatory Security Rules** (from security-baseline.md):
- Encryption at rest and in transit
- Access logging
- Application-level logging
- HTTP security headers
- Input validation
- Least-privilege access
- Restrictive network configuration
- Application-level access control
- Security hardening
- Software supply chain security
- Secure design principles
- Authentication and credential management
- Software and data integrity
- Alerting and monitoring
- Exception handling and fail-safe defaults

---

## 6. Testing Architecture

### 6.1 Testing Strategy

**Unit Tests**:
- Service layer methods
- Utility functions
- Validation logic
- Business rule enforcement

**Property-Based Tests** (PBT):
- Cart total calculations
- Stock quantity updates
- Price calculations
- Data serialization/deserialization

**Integration Tests**:
- API endpoint testing
- Service integration
- Database operations

### 6.2 Property-Based Testing Requirements

**10 PBT Rules** (from property-based-testing.md):
- Property identification during design
- Round-trip properties (serialization)
- Invariant properties (cart totals, stock levels)
- Idempotency properties
- Oracle and model-based testing
- Stateful property testing (cart operations)
- Generator quality
- Shrinking and reproducibility
- Framework selection
- Complementary testing strategy

---

## 7. Technology Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **UI Library**: React 18+
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: fetch API / axios

### Backend
- **Runtime**: Node.js
- **Framework**: Next.js API Routes
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt

### Database
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Migrations**: Prisma Migrate

### Cloud Services
- **Image Storage**: AWS S3 / Cloudinary
- **Deployment**: Local development (initially)

### Development Tools
- **Language**: TypeScript
- **Testing**: Jest + Property-based testing framework
- **Linting**: ESLint
- **Formatting**: Prettier

---

## 8. File Structure

```
project-root/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Home page
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── products/
│   │   ├── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   ├── cart/
│   │   └── page.tsx
│   ├── checkout/
│   │   └── page.tsx
│   ├── orders/
│   │   └── page.tsx
│   ├── admin/
│   │   ├── products/
│   │   │   └── page.tsx
│   │   └── orders/
│   │       └── page.tsx
│   └── api/                      # API Routes
│       ├── auth/
│       │   ├── register/
│       │   ├── login/
│       │   ├── logout/
│       │   └── me/
│       ├── products/
│       │   ├── route.ts
│       │   └── [id]/
│       │       └── route.ts
│       ├── cart/
│       │   ├── route.ts
│       │   └── items/
│       │       ├── route.ts
│       │       └── [id]/
│       │           └── route.ts
│       ├── orders/
│       │   ├── route.ts
│       │   └── [id]/
│       │       ├── route.ts
│       │       └── status/
│       │           └── route.ts
│       └── upload/
│           └── image/
│               └── route.ts
├── components/                   # React Components
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── AuthGuard.tsx
│   ├── products/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductSearch.tsx
│   │   ├── ProductFilters.tsx
│   │   ├── ProductSort.tsx
│   │   └── ProductForm.tsx
│   ├── cart/
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   └── QuantitySelector.tsx
│   ├── orders/
│   │   ├── OrderCard.tsx
│   │   ├── OrderDetails.tsx
│   │   ├── OrderStatusBadge.tsx
│   │   └── ShippingAddressForm.tsx
│   └── shared/
│       ├── Layout.tsx
│       ├── Header.tsx
│       ├── Navigation.tsx
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       ├── LoadingSpinner.tsx
│       └── ErrorMessage.tsx
├── lib/                          # Utilities and Services
│   ├── services/
│   │   ├── AuthService.ts
│   │   ├── ProductService.ts
│   │   ├── CartService.ts
│   │   ├── OrderService.ts
│   │   └── ImageService.ts
│   ├── middleware/
│   │   ├── authMiddleware.ts
│   │   ├── adminMiddleware.ts
│   │   └── errorMiddleware.ts
│   ├── validators/
│   │   ├── authValidator.ts
│   │   ├── productValidator.ts
│   │   ├── cartValidator.ts
│   │   └── orderValidator.ts
│   └── utils/
│       ├── jwt.ts
│       ├── password.ts
│       ├── prisma.ts
│       └── cloudStorage.ts
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── migrations/               # Database migrations
├── public/                       # Static assets
├── tests/                        # Test files
│   ├── unit/
│   ├── integration/
│   └── property-based/
├── .env                          # Environment variables
├── .env.example
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

---

## 9. Design Validation

### 9.1 Requirements Coverage

✅ All 24 user stories covered by components  
✅ All functional requirements mapped to services  
✅ All non-functional requirements addressed  
✅ Security baseline rules incorporated  
✅ Property-based testing requirements identified  

### 9.2 Design Quality Checks

✅ **Single Responsibility**: Each component has one clear purpose  
✅ **Separation of Concerns**: UI, business logic, and data access separated  
✅ **Loose Coupling**: Components depend on interfaces, not implementations  
✅ **High Cohesion**: Related functionality grouped together  
✅ **Testability**: All components designed for easy testing  
✅ **Scalability**: Architecture supports future growth  

### 9.3 Dependency Analysis

✅ No circular dependencies detected  
✅ Unidirectional data flow maintained  
✅ Clear layer boundaries  
✅ Service dependencies well-defined  
✅ Database access properly encapsulated  

---

## 10. Next Steps

After Application Design approval, the workflow proceeds to:

1. **Units Generation** - Break down into implementable units
2. **Functional Design** (per unit) - Detailed business logic design
3. **NFR Requirements** (per unit) - Security and testing requirements
4. **NFR Design** (per unit) - Security patterns and PBT generators
5. **Code Generation** (per unit) - Implementation
6. **Build and Test** - Integration and verification

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete - Ready for Review
