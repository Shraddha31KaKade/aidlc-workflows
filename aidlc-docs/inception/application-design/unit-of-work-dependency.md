# Unit of Work Dependencies

## Overview
This document defines the dependencies between units of work and provides the recommended development sequence for the E-Commerce application.

**Development Approach**: Sequential (one unit at a time in dependency order)  
**Parallelization**: Not applicable (sequential approach chosen)

---

## Dependency Matrix

| Unit | Depends On | Provides To | Dependency Type |
|------|-----------|-------------|-----------------|
| **Unit 1: Authentication & Foundation** | None (foundation) | Units 2, 3, 4 | Hard dependency (auth, shared components, database schema) |
| **Unit 2: Product Management** | Unit 1 | Units 3, 4 | Hard dependency (products needed for cart and orders) |
| **Unit 3: Shopping Cart** | Units 1, 2 | Unit 4 | Hard dependency (cart needed for checkout) |
| **Unit 4: Checkout & Orders** | Units 1, 2, 3 | None (terminal) | Hard dependency (needs auth, products, cart) |

### Dependency Visualization

```
┌─────────────────────────────────────────────────────────┐
│  Unit 1: Authentication & Foundation                    │
│  (Auth, Shared Components, Database Schema)             │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Provides: Auth, Shared UI, DB Schema
                          ↓
┌─────────────────────────────────────────────────────────┐
│  Unit 2: Product Management                             │
│  (Products, Search, Filters, Admin CRUD)                │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Provides: Products, Product Data
                          ↓
┌─────────────────────────────────────────────────────────┐
│  Unit 3: Shopping Cart                                  │
│  (Cart Management, Quantity Updates)                    │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Provides: Cart, Cart Items
                          ↓
┌─────────────────────────────────────────────────────────┐
│  Unit 4: Checkout & Orders                              │
│  (Order Placement, Order Management)                    │
└─────────────────────────────────────────────────────────┘
```

---

## Detailed Dependency Analysis

### Unit 1: Authentication & Foundation
**Status**: Foundation unit (no dependencies)

**Provides**:
- Authentication system (JWT, login, register, logout)
- Protected route middleware (authMiddleware, adminMiddleware)
- Role-based access control (Customer, Admin)
- Shared UI components (Layout, Header, Navigation, Button, Input, Modal, etc.)
- Error handling infrastructure (errorMiddleware)
- Database schema (all 6 Prisma models)
- Utilities (JWT, password hashing, Prisma client, cloud storage placeholder)

**Required By**:
- **Unit 2**: Needs auth middleware for admin routes, shared components for UI, database schema for Product model
- **Unit 3**: Needs auth middleware for cart routes, shared components for UI, database schema for Cart/CartItem models
- **Unit 4**: Needs auth middleware for order routes, shared components for UI, database schema for Order/OrderItem models

**Blocking**: All other units are blocked until Unit 1 is complete

---

### Unit 2: Product Management
**Status**: Depends on Unit 1

**Depends On**:
- **Unit 1 (Hard)**:
  - Auth middleware to protect admin product routes
  - Shared components (Layout, Header, Button, Input, Modal, etc.) for UI
  - Database schema with Product model
  - Prisma client utility
  - Cloud storage utility for image uploads

**Provides**:
- Product catalog (products available for browsing)
- Product CRUD operations (admin)
- Product search and filtering
- Product data for cart and orders
- Image upload functionality

**Required By**:
- **Unit 3**: Needs products to add to cart, product data for cart items
- **Unit 4**: Needs products for order items, stock management

**Blocking**: Units 3 and 4 are blocked until Unit 2 is complete

---

### Unit 3: Shopping Cart
**Status**: Depends on Units 1 and 2

**Depends On**:
- **Unit 1 (Hard)**:
  - Auth middleware to protect cart routes
  - Shared components for UI
  - Database schema with Cart and CartItem models
  - Prisma client utility
- **Unit 2 (Hard)**:
  - Products to add to cart
  - ProductService for stock validation
  - Product data to display in cart items

**Provides**:
- Shopping cart functionality
- Cart item management
- Cart total calculations
- Cart data for checkout

**Required By**:
- **Unit 4**: Needs cart for order creation, cart validation, cart clearing

**Blocking**: Unit 4 is blocked until Unit 3 is complete

---

### Unit 4: Checkout & Orders
**Status**: Depends on Units 1, 2, and 3

**Depends On**:
- **Unit 1 (Hard)**:
  - Auth middleware to protect order routes
  - Shared components for UI
  - Database schema with Order and OrderItem models
  - Prisma client utility
- **Unit 2 (Hard)**:
  - ProductService for stock deduction during order
  - Product data for order items
- **Unit 3 (Hard)**:
  - CartService for cart validation and clearing
  - Cart data to create order

**Provides**:
- Order placement functionality
- Order history for customers
- Order management for admins
- Complete e-commerce flow

**Required By**: None (terminal unit)

**Blocking**: None (no units depend on this)

---

## Development Sequence

### Recommended Sequence (Sequential Approach)

#### Phase 1: Foundation (Week 1-2)
**Unit 1: Authentication & Foundation**
- Build authentication system
- Create all shared components
- Define complete Prisma schema (all 6 models)
- Set up database migrations
- Implement middleware and utilities
- Create basic homepage with navigation

**Milestone**: Authentication working, shared components available, database ready

---

#### Phase 2: Product Catalog (Week 3-4)
**Unit 2: Product Management**
- Build admin product CRUD
- Implement image upload to cloud storage
- Create customer product browsing
- Add search and filtering
- Implement product detail page

**Milestone**: Products can be managed by admin and browsed by customers

---

#### Phase 3: Shopping Cart (Week 5)
**Unit 3: Shopping Cart**
- Build cart management
- Implement add to cart from product details
- Create cart page with quantity controls
- Add cart total calculations
- Implement stock validation

**Milestone**: Customers can add products to cart and manage cart items

---

#### Phase 4: Orders (Week 6-7)
**Unit 4: Checkout & Orders**
- Build shipping address form
- Create order summary page
- Implement order placement with transaction
- Add customer order history
- Build admin order management

**Milestone**: Complete e-commerce flow from browsing to order placement

---

## Integration Points

### Shared Component Integration
**Strategy**: Integrated (built with Unit 1)

- **Unit 1** creates all shared components
- **Units 2, 3, 4** consume shared components
- No circular dependencies
- Shared components are stable and reusable

**Shared Components**:
- Layout, Header, Navigation
- Button, Input, Modal
- LoadingSpinner, ErrorMessage

---

### Database Schema Integration
**Strategy**: Single Prisma schema (all models defined in Unit 1)

- **Unit 1** defines all 6 models in `prisma/schema.prisma`:
  - User
  - Product
  - Cart
  - CartItem
  - Order
  - OrderItem
- **Units 2, 3, 4** use the models defined in Unit 1
- All migrations run from single schema file
- No schema merging or conflicts

**Benefits**:
- Single source of truth for data models
- Relationships defined upfront
- No migration conflicts
- Easier to maintain referential integrity

---

### Service Layer Integration
**Strategy**: Services can call other services

- **AuthService** (Unit 1): Standalone, no dependencies
- **ProductService** (Unit 2): May call ImageService
- **ImageService** (Unit 2): Standalone, no dependencies
- **CartService** (Unit 3): Calls ProductService for stock validation
- **OrderService** (Unit 4): Calls CartService and ProductService for order creation

**Service Dependency Flow**:
```
OrderService (Unit 4)
    ├─> CartService (Unit 3)
    │       └─> ProductService (Unit 2)
    └─> ProductService (Unit 2)

ProductService (Unit 2)
    └─> ImageService (Unit 2)
```

---

### API Route Integration
**Strategy**: RESTful resource-based routes

- Each unit builds its own API routes
- Routes follow RESTful conventions
- No cross-unit route dependencies
- Middleware applied consistently

**Route Organization**:
- `/api/auth/*` - Unit 1
- `/api/products/*` - Unit 2
- `/api/upload/*` - Unit 2
- `/api/cart/*` - Unit 3
- `/api/orders/*` - Unit 4

---

## Risk Assessment

### Critical Path
**Unit 1 → Unit 2 → Unit 3 → Unit 4**

All units are on the critical path due to sequential dependencies. Any delay in one unit delays all subsequent units.

### Dependency Risks

#### High Risk
- **Unit 1 delays**: Blocks all other units (highest impact)
- **Database schema changes**: Affects all units if schema needs modification

#### Medium Risk
- **Unit 2 delays**: Blocks Units 3 and 4
- **Shared component changes**: May require updates in multiple units

#### Low Risk
- **Unit 3 delays**: Only blocks Unit 4
- **Unit 4 delays**: No downstream impact (terminal unit)

### Mitigation Strategies

1. **Prioritize Unit 1 completion**: Ensure foundation is solid before proceeding
2. **Thorough schema design**: Validate all models in Unit 1 to avoid later changes
3. **Stable shared components**: Test shared components thoroughly in Unit 1
4. **Clear service interfaces**: Define service contracts early to avoid breaking changes
5. **Incremental testing**: Test integration points as each unit is completed

---

## Parallel Development Opportunities

**Note**: Sequential approach was chosen, so parallel development is not applicable. However, if parallel development were considered in the future, the following opportunities exist:

### Potential Parallelization (Not Used)
- **Units 2 and 3** could theoretically be developed in parallel after Unit 1, but:
  - Unit 3 needs products from Unit 2 for meaningful testing
  - Cart functionality requires product data
  - Sequential approach is simpler and less risky

### Why Sequential Was Chosen
- **Simpler coordination**: No merge conflicts or integration issues
- **Easier testing**: Each unit can be fully tested before moving to next
- **Lower risk**: Dependencies are clear and managed
- **Better for small teams**: No need to split team across multiple units
- **Incremental value**: Each unit delivers working functionality

---

## Testing Strategy

### Unit-Level Testing
Each unit should be fully tested before proceeding to the next:

**Unit 1**:
- Authentication flows (register, login, logout)
- Protected route middleware
- Shared component rendering
- Database schema validation

**Unit 2**:
- Product CRUD operations
- Image upload functionality
- Search and filtering
- Admin access control

**Unit 3**:
- Add to cart
- Cart quantity updates
- Cart total calculations
- Stock validation

**Unit 4**:
- Order placement transaction
- Stock deduction
- Cart clearing
- Order status updates

### Integration Testing
After each unit is complete, test integration with previous units:

**After Unit 2**:
- Admin can create products using Unit 1 auth
- Customers can browse products using Unit 1 auth

**After Unit 3**:
- Customers can add Unit 2 products to cart
- Cart validates stock from Unit 2

**After Unit 4**:
- Orders can be created from Unit 3 cart
- Orders deduct stock from Unit 2 products

---

## Completion Criteria

### Unit 1 Complete When:
- [ ] All authentication flows working
- [ ] All shared components implemented and tested
- [ ] Complete Prisma schema defined
- [ ] Database migrations successful
- [ ] Middleware and utilities functional
- [ ] Basic homepage accessible

### Unit 2 Complete When:
- [ ] Admin can create, edit, delete products
- [ ] Images upload to cloud storage
- [ ] Customers can browse, search, filter products
- [ ] Product details page functional
- [ ] Integration with Unit 1 auth verified

### Unit 3 Complete When:
- [ ] Customers can add products to cart
- [ ] Cart page displays all items
- [ ] Quantity updates work correctly
- [ ] Cart totals calculate accurately
- [ ] Stock validation prevents over-ordering
- [ ] Integration with Units 1 and 2 verified

### Unit 4 Complete When:
- [ ] Customers can enter shipping address
- [ ] Order summary displays correctly
- [ ] Orders place successfully with transaction
- [ ] Stock deducts and cart clears
- [ ] Order history displays for customers
- [ ] Admin can manage order status
- [ ] Integration with Units 1, 2, and 3 verified

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
