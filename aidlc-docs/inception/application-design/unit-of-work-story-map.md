# Unit of Work Story Map

## Overview
This document maps user stories to units of work using a **strict feature alignment** strategy. Each story is assigned to the unit that implements its primary feature area.

**Mapping Strategy**: Strict Feature Alignment  
**Total Stories**: 24  
**Total Units**: 4

---

## Story Distribution Summary

| Unit | Stories Assigned | Must Have | Should Have | Could Have | Percentage |
|------|-----------------|-----------|-------------|------------|------------|
| Unit 1: Authentication & Foundation | 5 | 5 | 0 | 0 | 21% |
| Unit 2: Product Management | 10 | 9 | 1 | 0 | 42% |
| Unit 3: Shopping Cart | 4 | 4 | 0 | 0 | 17% |
| Unit 4: Checkout & Orders | 5 | 5 | 0 | 0 | 21% |
| **TOTAL** | **24** | **23** | **1** | **0** | **100%** |

---

## Unit 1: Authentication & Foundation

### Stories Assigned (5)

#### Story 1.1: User Registration
**Priority**: MUST HAVE  
**Feature Area**: Authentication  
**Rationale**: Core authentication feature implemented in Unit 1

**Implementation Scope**:
- Registration form component (`components/auth/RegisterForm.tsx`)
- Registration API route (`app/api/auth/register/route.ts`)
- AuthService registration method
- Password hashing utility
- User model (Prisma schema)

---

#### Story 1.2: User Login
**Priority**: MUST HAVE  
**Feature Area**: Authentication  
**Rationale**: Core authentication feature implemented in Unit 1

**Implementation Scope**:
- Login form component (`components/auth/LoginForm.tsx`)
- Login API route (`app/api/auth/login/route.ts`)
- AuthService login method
- JWT generation utility
- Session management

---

#### Story 1.3: User Logout
**Priority**: MUST HAVE  
**Feature Area**: Authentication  
**Rationale**: Core authentication feature implemented in Unit 1

**Implementation Scope**:
- Logout API route (`app/api/auth/logout/route.ts`)
- AuthService logout method
- JWT cookie clearing
- Session termination

---

#### Story 1.4: Protected Routes (Customer)
**Priority**: MUST HAVE  
**Feature Area**: Authentication  
**Rationale**: Authentication middleware implemented in Unit 1

**Implementation Scope**:
- AuthGuard component (`components/auth/AuthGuard.tsx`)
- Auth middleware (`middleware/authMiddleware.ts`)
- Route protection logic
- Redirect to login functionality

---

#### Story 1.5: Admin Access Control
**Priority**: MUST HAVE  
**Feature Area**: Authentication  
**Rationale**: Role-based access control implemented in Unit 1

**Implementation Scope**:
- Admin middleware (`middleware/adminMiddleware.ts`)
- Role verification in AuthService
- Admin route protection
- 403 error handling

---

## Unit 2: Product Management

### Stories Assigned (10)

#### Story 2.1: Add New Product
**Priority**: MUST HAVE  
**Feature Area**: Product Management (Admin)  
**Rationale**: Admin product creation feature in Unit 2

**Implementation Scope**:
- Product form component (`components/products/ProductForm.tsx`)
- Create product API route (`POST /api/products`)
- ProductService create method
- ImageService upload method
- Product model (defined in Unit 1 schema)

---

#### Story 2.2: Edit Existing Product
**Priority**: MUST HAVE  
**Feature Area**: Product Management (Admin)  
**Rationale**: Admin product editing feature in Unit 2

**Implementation Scope**:
- Product form component (reused from Story 2.1)
- Update product API route (`PUT /api/products/[id]`)
- ProductService update method
- Image replacement logic
- Product validation

---

#### Story 2.3: Delete Product
**Priority**: MUST HAVE  
**Feature Area**: Product Management (Admin)  
**Rationale**: Admin product deletion feature in Unit 2

**Implementation Scope**:
- Delete product API route (`DELETE /api/products/[id]`)
- ProductService delete method
- Image deletion via ImageService
- Cart cleanup logic
- Confirmation modal (shared component from Unit 1)

---

#### Story 2.4: View All Products (Admin)
**Priority**: MUST HAVE  
**Feature Area**: Product Management (Admin)  
**Rationale**: Admin product dashboard in Unit 2

**Implementation Scope**:
- Admin products page (`app/admin/products/page.tsx`)
- Product list API route (`GET /api/products`)
- ProductService list method
- Product table/grid display
- Pagination support

---

#### Story 2.5: Upload Product Images
**Priority**: MUST HAVE  
**Feature Area**: Product Management (Admin)  
**Rationale**: Image upload feature in Unit 2

**Implementation Scope**:
- Image upload API route (`POST /api/upload/image`)
- ImageService upload method
- Cloud storage integration
- File validation
- Upload progress indicator

---

#### Story 3.1: Browse Products
**Priority**: MUST HAVE  
**Feature Area**: Product Discovery (Customer)  
**Rationale**: Customer product browsing in Unit 2

**Implementation Scope**:
- Products page (`app/products/page.tsx`)
- Product card component (`components/products/ProductCard.tsx`)
- Product grid component (`components/products/ProductGrid.tsx`)
- Product list API route (`GET /api/products`)
- Pagination support

---

#### Story 3.2: Search Products
**Priority**: MUST HAVE  
**Feature Area**: Product Discovery (Customer)  
**Rationale**: Product search feature in Unit 2

**Implementation Scope**:
- Product search component (`components/products/ProductSearch.tsx`)
- Search query parameter in API route
- ProductService search logic
- Debounced search input
- Search results display

---

#### Story 3.3: Filter Products
**Priority**: MUST HAVE  
**Feature Area**: Product Discovery (Customer)  
**Rationale**: Product filtering feature in Unit 2

**Implementation Scope**:
- Product filters component (`components/products/ProductFilters.tsx`)
- Filter query parameters in API route
- ProductService filter logic
- Category, price, stock filters
- Filter state management

---

#### Story 3.4: Sort Products
**Priority**: SHOULD HAVE  
**Feature Area**: Product Discovery (Customer)  
**Rationale**: Product sorting feature in Unit 2

**Implementation Scope**:
- Product sort component (`components/products/ProductSort.tsx`)
- Sort query parameter in API route
- ProductService sort logic
- Sort options dropdown
- Sort state management

---

#### Story 3.5: View Product Details
**Priority**: MUST HAVE  
**Feature Area**: Product Discovery (Customer)  
**Rationale**: Product detail page in Unit 2

**Implementation Scope**:
- Product details page (`app/products/[id]/page.tsx`)
- Product detail API route (`GET /api/products/[id]`)
- ProductService get by ID method
- Product detail display
- Add to cart button (functional in Unit 3)

---

## Unit 3: Shopping Cart

### Stories Assigned (4)

#### Story 4.1: Add Product to Cart
**Priority**: MUST HAVE  
**Feature Area**: Shopping Cart  
**Rationale**: Cart item creation feature in Unit 3

**Implementation Scope**:
- Add to cart API route (`POST /api/cart/items`)
- CartService add item method
- Stock validation
- Cart item creation
- Cart icon update in header

**Dependencies**:
- Requires products from Unit 2
- Add to cart button on product details page (Unit 2)

---

#### Story 4.2: View Shopping Cart
**Priority**: MUST HAVE  
**Feature Area**: Shopping Cart  
**Rationale**: Cart display feature in Unit 3

**Implementation Scope**:
- Cart page (`app/cart/page.tsx`)
- Cart item component (`components/cart/CartItem.tsx`)
- Cart summary component (`components/cart/CartSummary.tsx`)
- Get cart API route (`GET /api/cart`)
- CartService get cart method

---

#### Story 4.3: Update Cart Quantity
**Priority**: MUST HAVE  
**Feature Area**: Shopping Cart  
**Rationale**: Cart quantity management in Unit 3

**Implementation Scope**:
- Quantity selector component (`components/cart/QuantitySelector.tsx`)
- Update cart item API route (`PUT /api/cart/items/[id]`)
- CartService update quantity method
- Stock validation
- Real-time total updates

---

#### Story 4.4: Remove Product from Cart
**Priority**: MUST HAVE  
**Feature Area**: Shopping Cart  
**Rationale**: Cart item deletion feature in Unit 3

**Implementation Scope**:
- Remove button in cart item component
- Delete cart item API route (`DELETE /api/cart/items/[id]`)
- CartService remove item method
- Cart total recalculation
- Empty cart handling

---

## Unit 4: Checkout & Orders

### Stories Assigned (5)

#### Story 5.1: Enter Shipping Address
**Priority**: MUST HAVE  
**Feature Area**: Checkout  
**Rationale**: Checkout address form in Unit 4

**Implementation Scope**:
- Checkout page (`app/checkout/page.tsx`)
- Shipping address form component (`components/orders/ShippingAddressForm.tsx`)
- Address validation
- Form state management
- Navigation to order summary

---

#### Story 5.2: Review Order Summary
**Priority**: MUST HAVE  
**Feature Area**: Checkout  
**Rationale**: Order review feature in Unit 4

**Implementation Scope**:
- Order summary section in checkout page
- Cart items display
- Shipping address display
- Order total calculation
- Final stock validation

**Dependencies**:
- Requires cart from Unit 3
- Requires products from Unit 2

---

#### Story 5.3: Place Order
**Priority**: MUST HAVE  
**Feature Area**: Checkout  
**Rationale**: Order creation feature in Unit 4

**Implementation Scope**:
- Create order API route (`POST /api/orders`)
- OrderService create order method
- Transaction coordination (order + stock + cart clear)
- Order confirmation page
- Order confirmation message

**Dependencies**:
- Requires cart from Unit 3 (CartService)
- Requires products from Unit 2 (ProductService for stock deduction)

---

#### Story 5.4: View Order History (Customer)
**Priority**: MUST HAVE  
**Feature Area**: Orders  
**Rationale**: Customer order history in Unit 4

**Implementation Scope**:
- Orders page (`app/orders/page.tsx`)
- Order card component (`components/orders/OrderCard.tsx`)
- Order details component (`components/orders/OrderDetails.tsx`)
- Order status badge component (`components/orders/OrderStatusBadge.tsx`)
- Get orders API route (`GET /api/orders`)
- OrderService get user orders method

---

#### Story 5.5: Manage Order Status (Admin)
**Priority**: MUST HAVE  
**Feature Area**: Orders  
**Rationale**: Admin order management in Unit 4

**Implementation Scope**:
- Admin orders page (`app/admin/orders/page.tsx`)
- Order status update API route (`PUT /api/orders/[id]/status`)
- OrderService update status method
- Order filtering and search
- Status dropdown

---

## Cross-Cutting Stories

**Note**: No cross-cutting stories exist due to strict feature alignment strategy. All stories are cleanly assigned to a single unit based on their primary feature area.

---

## Story Dependencies

### Inter-Unit Story Dependencies

#### Unit 2 → Unit 3
- **Story 3.5 (View Product Details)** includes "Add to Cart" button, but functionality is implemented in **Story 4.1 (Add Product to Cart)**
- **Resolution**: Button is rendered in Unit 2 but becomes functional in Unit 3

#### Unit 3 → Unit 4
- **Story 4.2 (View Shopping Cart)** includes "Proceed to Checkout" button, which navigates to checkout implemented in **Story 5.1 (Enter Shipping Address)**
- **Resolution**: Button is rendered in Unit 3 but navigates to Unit 4 page

#### Unit 2 + Unit 3 → Unit 4
- **Story 5.2 (Review Order Summary)** and **Story 5.3 (Place Order)** depend on cart data from Unit 3 and product data from Unit 2
- **Resolution**: OrderService calls CartService and ProductService

---

## Story Implementation Order

### Unit 1 Stories (Week 1-2)
1. Story 1.1: User Registration
2. Story 1.2: User Login
3. Story 1.3: User Logout
4. Story 1.4: Protected Routes (Customer)
5. Story 1.5: Admin Access Control

**Milestone**: Authentication system complete

---

### Unit 2 Stories (Week 3-4)
1. Story 2.5: Upload Product Images (foundation for other stories)
2. Story 2.1: Add New Product
3. Story 2.4: View All Products (Admin)
4. Story 2.2: Edit Existing Product
5. Story 2.3: Delete Product
6. Story 3.1: Browse Products
7. Story 3.2: Search Products
8. Story 3.3: Filter Products
9. Story 3.4: Sort Products
10. Story 3.5: View Product Details

**Milestone**: Product catalog complete

---

### Unit 3 Stories (Week 5)
1. Story 4.1: Add Product to Cart
2. Story 4.2: View Shopping Cart
3. Story 4.3: Update Cart Quantity
4. Story 4.4: Remove Product from Cart

**Milestone**: Shopping cart complete

---

### Unit 4 Stories (Week 6-7)
1. Story 5.1: Enter Shipping Address
2. Story 5.2: Review Order Summary
3. Story 5.3: Place Order
4. Story 5.4: View Order History (Customer)
5. Story 5.5: Manage Order Status (Admin)

**Milestone**: Complete e-commerce flow

---

## Coverage Verification

### All Stories Assigned: ✅
- Total stories: 24
- Stories assigned: 24
- Unassigned stories: 0

### All Feature Areas Covered: ✅
- Authentication & User Management: 5 stories → Unit 1
- Product Management (Admin): 5 stories → Unit 2
- Product Discovery (Customer): 5 stories → Unit 2
- Shopping Cart: 4 stories → Unit 3
- Checkout & Orders: 5 stories → Unit 4

### All Priorities Covered: ✅
- Must Have: 23 stories (96%)
- Should Have: 1 story (4%)
- Could Have: 0 stories
- Won't Have: 0 stories

---

## Story-to-Component Traceability

### Unit 1: Authentication & Foundation
| Story | Components | API Routes | Services |
|-------|-----------|-----------|----------|
| 1.1 | RegisterForm, RegisterPage | POST /api/auth/register | AuthService.register |
| 1.2 | LoginForm, LoginPage | POST /api/auth/login | AuthService.login |
| 1.3 | Header (logout button) | POST /api/auth/logout | AuthService (logout) |
| 1.4 | AuthGuard | authMiddleware | AuthService.validateToken |
| 1.5 | (middleware only) | adminMiddleware | AuthService.checkAdminRole |

### Unit 2: Product Management
| Story | Components | API Routes | Services |
|-------|-----------|-----------|----------|
| 2.1 | ProductForm, AdminProductsPage | POST /api/products | ProductService.createProduct, ImageService.uploadImage |
| 2.2 | ProductForm, AdminProductsPage | PUT /api/products/[id] | ProductService.updateProduct, ImageService |
| 2.3 | AdminProductsPage, Modal | DELETE /api/products/[id] | ProductService.deleteProduct, ImageService.deleteImage |
| 2.4 | AdminProductsPage | GET /api/products | ProductService.getAllProducts |
| 2.5 | ProductForm | POST /api/upload/image | ImageService.uploadImage |
| 3.1 | ProductCard, ProductGrid, ProductsPage | GET /api/products | ProductService.getAllProducts |
| 3.2 | ProductSearch, ProductsPage | GET /api/products?search= | ProductService.getAllProducts |
| 3.3 | ProductFilters, ProductsPage | GET /api/products?filters= | ProductService.getAllProducts |
| 3.4 | ProductSort, ProductsPage | GET /api/products?sortBy= | ProductService.getAllProducts |
| 3.5 | ProductDetailsPage | GET /api/products/[id] | ProductService.getProductById |

### Unit 3: Shopping Cart
| Story | Components | API Routes | Services |
|-------|-----------|-----------|----------|
| 4.1 | ProductDetailsPage (button) | POST /api/cart/items | CartService.addItem |
| 4.2 | CartPage, CartItem, CartSummary | GET /api/cart | CartService.getCart |
| 4.3 | QuantitySelector, CartItem | PUT /api/cart/items/[id] | CartService.updateItemQuantity |
| 4.4 | CartItem (remove button) | DELETE /api/cart/items/[id] | CartService.removeItem |

### Unit 4: Checkout & Orders
| Story | Components | API Routes | Services |
|-------|-----------|-----------|----------|
| 5.1 | ShippingAddressForm, CheckoutPage | (form only, no API) | (validation only) |
| 5.2 | CheckoutPage (summary section) | GET /api/cart | CartService.validateCartStock |
| 5.3 | CheckoutPage (place order button) | POST /api/orders | OrderService.createOrder |
| 5.4 | OrdersPage, OrderCard, OrderDetails | GET /api/orders | OrderService.getOrdersByUser |
| 5.5 | AdminOrdersPage, OrderStatusBadge | GET /api/orders, PUT /api/orders/[id]/status | OrderService.getAllOrders, OrderService.updateOrderStatus |

---

## Testing Strategy by Story

### Unit 1 Story Testing
- **Story 1.1**: Test registration form validation, duplicate email handling, password hashing
- **Story 1.2**: Test login authentication, JWT generation, session persistence
- **Story 1.3**: Test logout cookie clearing, session termination
- **Story 1.4**: Test protected route redirection, authenticated access
- **Story 1.5**: Test admin role verification, 403 error for non-admin

### Unit 2 Story Testing
- **Story 2.1**: Test product creation, image upload, validation
- **Story 2.2**: Test product update, image replacement
- **Story 2.3**: Test product deletion, cart cleanup, image deletion
- **Story 2.4**: Test admin product list, pagination, sorting
- **Story 2.5**: Test image upload, file validation, cloud storage
- **Story 3.1**: Test product browsing, pagination, responsive grid
- **Story 3.2**: Test search functionality, partial matches, case-insensitive
- **Story 3.3**: Test filtering by category, price, stock
- **Story 3.4**: Test sorting by price, name, date
- **Story 3.5**: Test product detail display, stock status

### Unit 3 Story Testing
- **Story 4.1**: Test add to cart, stock validation, quantity limits
- **Story 4.2**: Test cart display, total calculation, empty cart
- **Story 4.3**: Test quantity updates, stock validation, total recalculation
- **Story 4.4**: Test item removal, cart total update, empty cart handling

### Unit 4 Story Testing
- **Story 5.1**: Test address form validation, field-level errors
- **Story 5.2**: Test order summary display, final stock validation
- **Story 5.3**: Test order creation transaction, stock deduction, cart clearing
- **Story 5.4**: Test order history display, order details expansion
- **Story 5.5**: Test admin order list, status updates, filtering

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
