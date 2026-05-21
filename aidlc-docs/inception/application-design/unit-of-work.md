# Units of Work

## Overview
This document defines the units of work for the E-Commerce application using a **feature-based decomposition strategy**. Each unit represents a cohesive feature area with its own frontend components, API routes, services, and data models.

**Decomposition Strategy**: Feature-Based Units  
**Development Approach**: Sequential (one unit at a time in dependency order)  
**Shared Components**: Integrated (built with first unit that needs them)  
**Database Schema**: Single Prisma schema (all models together)  
**Story Mapping**: Strict feature alignment (stories assigned to their feature's unit)

---

## Unit Definitions

### Unit 1: Authentication & Foundation
**Purpose**: Establish authentication system and shared infrastructure  
**Priority**: 1 (Foundation - must be built first)  
**Estimated Duration**: 1-2 weeks

#### Responsibilities
- User registration and login
- JWT authentication and session management
- Role-based access control (Customer, Admin)
- Protected route middleware
- Shared UI components (Layout, Header, Navigation, Button, Input, Modal, etc.)
- Shared utilities (JWT, password hashing, Prisma client)
- Database schema setup (all models)
- Error handling infrastructure

#### Components Assigned

**Pages** (3):
- `app/page.tsx` - HomePage (landing page)
- `app/login/page.tsx` - LoginPage
- `app/register/page.tsx` - RegisterPage

**Feature Components** (3):
- `components/auth/LoginForm.tsx`
- `components/auth/RegisterForm.tsx`
- `components/auth/AuthGuard.tsx`

**Shared Components** (8):
- `components/shared/Layout.tsx`
- `components/shared/Header.tsx`
- `components/shared/Navigation.tsx`
- `components/shared/Button.tsx`
- `components/shared/Input.tsx`
- `components/shared/Modal.tsx`
- `components/shared/LoadingSpinner.tsx`
- `components/shared/ErrorMessage.tsx`

**API Routes** (4):
- `app/api/auth/register/route.ts` - POST /api/auth/register
- `app/api/auth/login/route.ts` - POST /api/auth/login
- `app/api/auth/logout/route.ts` - POST /api/auth/logout
- `app/api/auth/me/route.ts` - GET /api/auth/me

**Services** (1):
- `lib/services/AuthService.ts` - Authentication business logic

**Database Models** (6 - ALL models defined in single schema):
- User
- Product
- Cart
- CartItem
- Order
- OrderItem

**Middleware** (3):
- `middleware/authMiddleware.ts` - Authentication verification
- `middleware/adminMiddleware.ts` - Admin role verification
- `middleware/errorMiddleware.ts` - Centralized error handling

**Validators** (1):
- `lib/validators/authValidator.ts` - Authentication input validation

**Utilities** (4):
- `lib/utils/jwt.ts` - JWT token operations
- `lib/utils/password.ts` - Password hashing
- `lib/utils/prisma.ts` - Prisma client singleton
- `lib/utils/cloudStorage.ts` - Cloud storage operations (placeholder for Unit 2)

#### Deliverables
- ✅ User registration functionality
- ✅ User login with JWT authentication
- ✅ User logout
- ✅ Protected route middleware
- ✅ Admin access control
- ✅ Complete Prisma schema with all 6 models
- ✅ Database migrations
- ✅ All shared UI components
- ✅ Error handling infrastructure
- ✅ Basic homepage with navigation

#### User Stories Assigned (5)
- Story 1.1: User Registration
- Story 1.2: User Login
- Story 1.3: User Logout
- Story 1.4: Protected Routes (Customer)
- Story 1.5: Admin Access Control

---

### Unit 2: Product Management
**Purpose**: Enable product catalog management for admins and browsing for customers  
**Priority**: 2 (Depends on Unit 1 for auth and shared components)  
**Estimated Duration**: 1-2 weeks

#### Responsibilities
- Product CRUD operations (Admin)
- Product listing and browsing (Customer)
- Product search and filtering
- Product sorting
- Product detail views
- Image upload to cloud storage
- Stock management

#### Components Assigned

**Pages** (3):
- `app/products/page.tsx` - ProductsPage (customer view)
- `app/products/[id]/page.tsx` - ProductDetailsPage
- `app/admin/products/page.tsx` - AdminProductsPage

**Feature Components** (6):
- `components/products/ProductCard.tsx`
- `components/products/ProductGrid.tsx`
- `components/products/ProductSearch.tsx`
- `components/products/ProductFilters.tsx`
- `components/products/ProductSort.tsx`
- `components/products/ProductForm.tsx` (Admin)

**API Routes** (6):
- `app/api/products/route.ts` - GET /api/products, POST /api/products
- `app/api/products/[id]/route.ts` - GET /api/products/[id], PUT /api/products/[id], DELETE /api/products/[id]
- `app/api/upload/image/route.ts` - POST /api/upload/image

**Services** (2):
- `lib/services/ProductService.ts` - Product business logic
- `lib/services/ImageService.ts` - Image upload and management

**Validators** (1):
- `lib/validators/productValidator.ts` - Product input validation

#### Deliverables
- ✅ Admin product creation with image upload
- ✅ Admin product editing
- ✅ Admin product deletion
- ✅ Admin product list view
- ✅ Customer product browsing
- ✅ Product search functionality
- ✅ Product filtering (category, price, stock)
- ✅ Product sorting
- ✅ Product detail page
- ✅ Cloud storage integration for images
- ✅ Stock availability display

#### User Stories Assigned (10)
- Story 2.1: Add New Product
- Story 2.2: Edit Existing Product
- Story 2.3: Delete Product
- Story 2.4: View All Products (Admin)
- Story 2.5: Upload Product Images
- Story 3.1: Browse Products
- Story 3.2: Search Products
- Story 3.3: Filter Products
- Story 3.4: Sort Products
- Story 3.5: View Product Details

---

### Unit 3: Shopping Cart
**Purpose**: Enable customers to manage their shopping cart  
**Priority**: 3 (Depends on Unit 1 for auth, Unit 2 for products)  
**Estimated Duration**: 1 week

#### Responsibilities
- Add products to cart
- View cart contents
- Update cart item quantities
- Remove items from cart
- Cart total calculations
- Stock validation for cart items
- Cart persistence across sessions

#### Components Assigned

**Pages** (1):
- `app/cart/page.tsx` - CartPage

**Feature Components** (3):
- `components/cart/CartItem.tsx`
- `components/cart/CartSummary.tsx`
- `components/cart/QuantitySelector.tsx`

**API Routes** (2):
- `app/api/cart/route.ts` - GET /api/cart
- `app/api/cart/items/route.ts` - POST /api/cart/items
- `app/api/cart/items/[id]/route.ts` - PUT /api/cart/items/[id], DELETE /api/cart/items/[id]

**Services** (1):
- `lib/services/CartService.ts` - Cart business logic

**Validators** (1):
- `lib/validators/cartValidator.ts` - Cart input validation

#### Deliverables
- ✅ Add to cart functionality from product details
- ✅ Cart page with all items
- ✅ Quantity increase/decrease controls
- ✅ Remove item from cart
- ✅ Cart total calculation
- ✅ Stock validation
- ✅ Cart persistence in database
- ✅ Cart icon with item count in header

#### User Stories Assigned (4)
- Story 4.1: Add Product to Cart
- Story 4.2: View Shopping Cart
- Story 4.3: Update Cart Quantity
- Story 4.4: Remove Product from Cart

---

### Unit 4: Checkout & Orders
**Purpose**: Enable order placement and order management  
**Priority**: 4 (Depends on Unit 1 for auth, Unit 3 for cart)  
**Estimated Duration**: 1-2 weeks

#### Responsibilities
- Shipping address collection
- Order summary and review
- Order placement with transaction coordination
- Stock deduction during order
- Cart clearing after order
- Order history for customers
- Order management for admins
- Order status updates

#### Components Assigned

**Pages** (3):
- `app/checkout/page.tsx` - CheckoutPage
- `app/orders/page.tsx` - OrdersPage (customer view)
- `app/admin/orders/page.tsx` - AdminOrdersPage

**Feature Components** (4):
- `components/orders/OrderCard.tsx`
- `components/orders/OrderDetails.tsx`
- `components/orders/OrderStatusBadge.tsx`
- `components/orders/ShippingAddressForm.tsx`

**API Routes** (3):
- `app/api/orders/route.ts` - GET /api/orders, POST /api/orders
- `app/api/orders/[id]/route.ts` - GET /api/orders/[id]
- `app/api/orders/[id]/status/route.ts` - PUT /api/orders/[id]/status

**Services** (1):
- `lib/services/OrderService.ts` - Order business logic

**Validators** (1):
- `lib/validators/orderValidator.ts` - Order input validation

#### Deliverables
- ✅ Shipping address form with validation
- ✅ Order summary page
- ✅ Order placement with transaction
- ✅ Stock deduction on order
- ✅ Cart clearing after order
- ✅ Order confirmation page
- ✅ Customer order history
- ✅ Admin order management dashboard
- ✅ Order status updates (Admin)
- ✅ Order filtering and search (Admin)

#### User Stories Assigned (5)
- Story 5.1: Enter Shipping Address
- Story 5.2: Review Order Summary
- Story 5.3: Place Order
- Story 5.4: View Order History (Customer)
- Story 5.5: Manage Order Status (Admin)

---

## Code Organization Strategy (Greenfield)

### Project Structure
```
e-commerce-app/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # HomePage (Unit 1)
│   ├── login/
│   │   └── page.tsx              # LoginPage (Unit 1)
│   ├── register/
│   │   └── page.tsx              # RegisterPage (Unit 1)
│   ├── products/
│   │   ├── page.tsx              # ProductsPage (Unit 2)
│   │   └── [id]/
│   │       └── page.tsx          # ProductDetailsPage (Unit 2)
│   ├── cart/
│   │   └── page.tsx              # CartPage (Unit 3)
│   ├── checkout/
│   │   └── page.tsx              # CheckoutPage (Unit 4)
│   ├── orders/
│   │   └── page.tsx              # OrdersPage (Unit 4)
│   ├── admin/
│   │   ├── products/
│   │   │   └── page.tsx          # AdminProductsPage (Unit 2)
│   │   └── orders/
│   │       └── page.tsx          # AdminOrdersPage (Unit 4)
│   └── api/                      # API Routes
│       ├── auth/                 # Unit 1
│       │   ├── register/route.ts
│       │   ├── login/route.ts
│       │   ├── logout/route.ts
│       │   └── me/route.ts
│       ├── products/             # Unit 2
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── cart/                 # Unit 3
│       │   ├── route.ts
│       │   └── items/
│       │       ├── route.ts
│       │       └── [id]/route.ts
│       ├── orders/               # Unit 4
│       │   ├── route.ts
│       │   └── [id]/
│       │       ├── route.ts
│       │       └── status/route.ts
│       └── upload/               # Unit 2
│           └── image/route.ts
│
├── components/                   # React Components
│   ├── auth/                     # Unit 1
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── AuthGuard.tsx
│   ├── products/                 # Unit 2
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductSearch.tsx
│   │   ├── ProductFilters.tsx
│   │   ├── ProductSort.tsx
│   │   └── ProductForm.tsx
│   ├── cart/                     # Unit 3
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   └── QuantitySelector.tsx
│   ├── orders/                   # Unit 4
│   │   ├── OrderCard.tsx
│   │   ├── OrderDetails.tsx
│   │   ├── OrderStatusBadge.tsx
│   │   └── ShippingAddressForm.tsx
│   └── shared/                   # Unit 1 (shared across all)
│       ├── Layout.tsx
│       ├── Header.tsx
│       ├── Navigation.tsx
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       ├── LoadingSpinner.tsx
│       └── ErrorMessage.tsx
│
├── lib/                          # Business Logic & Utilities
│   ├── services/                 # Domain Services
│   │   ├── AuthService.ts        # Unit 1
│   │   ├── ProductService.ts     # Unit 2
│   │   ├── ImageService.ts       # Unit 2
│   │   ├── CartService.ts        # Unit 3
│   │   └── OrderService.ts       # Unit 4
│   ├── validators/               # Input Validators
│   │   ├── authValidator.ts      # Unit 1
│   │   ├── productValidator.ts   # Unit 2
│   │   ├── cartValidator.ts      # Unit 3
│   │   └── orderValidator.ts     # Unit 4
│   └── utils/                    # Utilities
│       ├── jwt.ts                # Unit 1
│       ├── password.ts           # Unit 1
│       ├── prisma.ts             # Unit 1
│       └── cloudStorage.ts       # Unit 2
│
├── middleware/                   # Middleware Functions
│   ├── authMiddleware.ts         # Unit 1
│   ├── adminMiddleware.ts        # Unit 1
│   └── errorMiddleware.ts        # Unit 1
│
├── prisma/                       # Database
│   └── schema.prisma             # Unit 1 (all models defined together)
│
├── public/                       # Static Assets
│   └── images/
│
├── .env                          # Environment Variables
├── .env.example                  # Environment Template
├── .gitignore
├── next.config.js                # Next.js Configuration
├── tailwind.config.js            # Tailwind CSS Configuration
├── tsconfig.json                 # TypeScript Configuration
├── package.json                  # Dependencies
└── README.md                     # Project Documentation
```

### Development Sequence
1. **Unit 1 (Authentication & Foundation)** - Build first
   - Sets up database schema, shared components, auth system
   - Provides foundation for all other units
2. **Unit 2 (Product Management)** - Build second
   - Depends on Unit 1 for auth and shared components
   - Provides products for cart and orders
3. **Unit 3 (Shopping Cart)** - Build third
   - Depends on Unit 1 for auth, Unit 2 for products
   - Provides cart for checkout
4. **Unit 4 (Checkout & Orders)** - Build last
   - Depends on Unit 1 for auth, Unit 3 for cart
   - Completes the e-commerce flow

### Integration Points
- **Shared Components**: Built in Unit 1, used by all units
- **Database Schema**: Defined in Unit 1, used by all units
- **Authentication**: Built in Unit 1, protects routes in all units
- **Services**: Each unit builds its own service, services can call each other
- **API Routes**: Each unit builds its own routes, follow RESTful conventions

---

## Unit Summary

| Unit | Components | API Routes | Services | Stories | Duration |
|------|-----------|-----------|----------|---------|----------|
| Unit 1: Authentication & Foundation | 14 + 8 shared + 3 middleware + 4 utils | 4 | 1 | 5 | 1-2 weeks |
| Unit 2: Product Management | 9 | 6 | 2 | 10 | 1-2 weeks |
| Unit 3: Shopping Cart | 4 | 3 | 1 | 4 | 1 week |
| Unit 4: Checkout & Orders | 7 | 3 | 1 | 5 | 1-2 weeks |
| **TOTAL** | **73** | **15** | **5** | **24** | **4-7 weeks** |

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
