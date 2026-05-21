# Application Components

## Overview
This document defines all components in the E-Commerce application, organized by layer and feature area.

---

## Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                      │
│              (React Components + Pages)                  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                     API LAYER                            │
│              (Next.js API Routes)                        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                   SERVICE LAYER                          │
│           (Domain Services + Business Logic)             │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    DATA LAYER                            │
│              (Prisma Models + Database)                  │
└─────────────────────────────────────────────────────────┘
```

---

## 1. Presentation Layer (Frontend Components)

### 1.1 Pages (Next.js App Router)

#### HomePage
- **Location**: `app/page.tsx`
- **Purpose**: Landing page with welcome message and featured products
- **Responsibilities**:
  - Display welcome message
  - Show featured/newest products
  - Provide navigation to other sections
- **Key Features**: Hero section, product grid, navigation links

#### LoginPage
- **Location**: `app/login/page.tsx`
- **Purpose**: User authentication page
- **Responsibilities**:
  - Display login form
  - Handle login submission
  - Redirect after successful login
  - Show error messages
- **Key Features**: Email/password form, validation, error display, link to register

#### RegisterPage
- **Location**: `app/register/page.tsx`
- **Purpose**: User registration page
- **Responsibilities**:
  - Display registration form
  - Handle registration submission
  - Validate user input
  - Redirect to login after success
- **Key Features**: Email/password form, validation, error display, link to login

#### ProductsPage
- **Location**: `app/products/page.tsx`
- **Purpose**: Product listing with search and filters
- **Responsibilities**:
  - Display all products
  - Provide search functionality
  - Provide filter and sort options
  - Handle pagination
- **Key Features**: Product grid, search bar, filters, sorting dropdown

#### ProductDetailsPage
- **Location**: `app/products/[id]/page.tsx`
- **Purpose**: Detailed product information
- **Responsibilities**:
  - Display full product details
  - Show stock availability
  - Provide add to cart functionality
  - Handle quantity selection
- **Key Features**: Product image, description, price, stock status, add to cart

#### CartPage
- **Location**: `app/cart/page.tsx`
- **Purpose**: Shopping cart management
- **Responsibilities**:
  - Display all cart items
  - Allow quantity updates
  - Allow item removal
  - Show cart total
  - Provide checkout button
- **Key Features**: Cart items list, quantity controls, remove buttons, total calculation

#### CheckoutPage
- **Location**: `app/checkout/page.tsx`
- **Purpose**: Order checkout process
- **Responsibilities**:
  - Collect shipping address
  - Display order summary
  - Handle order placement
  - Show confirmation
- **Key Features**: Address form, order summary, place order button

#### OrdersPage
- **Location**: `app/orders/page.tsx`
- **Purpose**: Order history for customers
- **Responsibilities**:
  - Display user's orders
  - Show order details
  - Display order status
- **Key Features**: Orders list, order details, status indicators

#### AdminProductsPage
- **Location**: `app/admin/products/page.tsx`
- **Purpose**: Product management dashboard
- **Responsibilities**:
  - Display all products
  - Provide CRUD operations
  - Show stock levels
  - Handle image uploads
- **Key Features**: Product table, add/edit/delete buttons, image upload

#### AdminOrdersPage
- **Location**: `app/admin/orders/page.tsx`
- **Purpose**: Order management dashboard
- **Responsibilities**:
  - Display all orders
  - Allow status updates
  - Show customer information
  - Filter orders by status
- **Key Features**: Orders table, status dropdown, filters, search

### 1.2 Feature Components (Organized by Feature)

#### Authentication Feature (`components/auth/`)

**LoginForm**
- **Purpose**: Login form component
- **Responsibilities**: Email/password inputs, validation, submission
- **Props**: onSubmit, loading, error

**RegisterForm**
- **Purpose**: Registration form component
- **Responsibilities**: Email/password inputs, validation, submission
- **Props**: onSubmit, loading, error

**AuthGuard**
- **Purpose**: Protected route wrapper
- **Responsibilities**: Check authentication, redirect if not authenticated
- **Props**: children, requiredRole

#### Products Feature (`components/products/`)

**ProductCard**
- **Purpose**: Product display card
- **Responsibilities**: Show product image, name, price, stock status
- **Props**: product, onClick

**ProductGrid**
- **Purpose**: Grid layout for products
- **Responsibilities**: Display products in responsive grid
- **Props**: products, loading

**ProductSearch**
- **Purpose**: Search input component
- **Responsibilities**: Search input, debounced search
- **Props**: onSearch, placeholder

**ProductFilters**
- **Purpose**: Filter panel component
- **Responsibilities**: Category, price range, stock filters
- **Props**: onFilterChange, categories

**ProductSort**
- **Purpose**: Sort dropdown component
- **Responsibilities**: Sort options selection
- **Props**: onSortChange, currentSort

**ProductForm**
- **Purpose**: Product create/edit form (Admin)
- **Responsibilities**: All product fields, image upload, validation
- **Props**: product, onSubmit, loading, error

#### Cart Feature (`components/cart/`)

**CartItem**
- **Purpose**: Single cart item display
- **Responsibilities**: Show item details, quantity controls, remove button
- **Props**: item, onUpdateQuantity, onRemove

**CartSummary**
- **Purpose**: Cart total and checkout
- **Responsibilities**: Display subtotal, total, checkout button
- **Props**: total, onCheckout

**QuantitySelector**
- **Purpose**: Quantity increase/decrease controls
- **Responsibilities**: +/- buttons, quantity display, stock validation
- **Props**: quantity, max, onChange

#### Orders Feature (`components/orders/`)

**OrderCard**
- **Purpose**: Order display card
- **Responsibilities**: Show order summary, status, date
- **Props**: order, onClick

**OrderDetails**
- **Purpose**: Detailed order information
- **Responsibilities**: Show all order items, shipping address, status
- **Props**: order

**OrderStatusBadge**
- **Purpose**: Order status indicator
- **Responsibilities**: Display status with appropriate styling
- **Props**: status

**ShippingAddressForm**
- **Purpose**: Shipping address input form
- **Responsibilities**: All address fields, validation
- **Props**: onSubmit, initialValues, loading

### 1.3 Shared Components (`components/shared/`)

**Layout**
- **Purpose**: Main application layout
- **Responsibilities**: Header, navigation, footer, children
- **Props**: children

**Header**
- **Purpose**: Application header
- **Responsibilities**: Logo, navigation menu, cart icon, user menu
- **Props**: user, cartCount

**Navigation**
- **Purpose**: Main navigation menu
- **Responsibilities**: Links to main pages, role-based menu items
- **Props**: user

**Button**
- **Purpose**: Reusable button component
- **Responsibilities**: Consistent button styling, loading state
- **Props**: children, onClick, variant, loading, disabled

**Input**
- **Purpose**: Reusable input component
- **Responsibilities**: Consistent input styling, validation display
- **Props**: label, value, onChange, error, type

**Modal**
- **Purpose**: Modal dialog component
- **Responsibilities**: Overlay, content display, close functionality
- **Props**: isOpen, onClose, title, children

**LoadingSpinner**
- **Purpose**: Loading indicator
- **Responsibilities**: Display loading animation
- **Props**: size

**ErrorMessage**
- **Purpose**: Error display component
- **Responsibilities**: Show error messages with styling
- **Props**: message

---

## 2. API Layer (Next.js API Routes)

### 2.1 Authentication Routes (`app/api/auth/`)

**POST /api/auth/register**
- **Purpose**: User registration endpoint
- **Responsibilities**: Validate input, create user, return success/error
- **Request**: { email, password }
- **Response**: { success, message, user? }

**POST /api/auth/login**
- **Purpose**: User login endpoint
- **Responsibilities**: Authenticate user, generate JWT, set cookie
- **Request**: { email, password }
- **Response**: { success, token, user }

**POST /api/auth/logout**
- **Purpose**: User logout endpoint
- **Responsibilities**: Clear authentication cookie
- **Request**: None
- **Response**: { success }

**GET /api/auth/me**
- **Purpose**: Get current user endpoint
- **Responsibilities**: Return authenticated user info
- **Request**: None (uses cookie)
- **Response**: { user }

### 2.2 Product Routes (`app/api/products/`)

**GET /api/products**
- **Purpose**: List all products
- **Responsibilities**: Return products with optional filters, search, sort
- **Query Params**: search, category, minPrice, maxPrice, inStock, sortBy
- **Response**: { products, total }

**GET /api/products/[id]**
- **Purpose**: Get single product
- **Responsibilities**: Return product details by ID
- **Response**: { product }

**POST /api/products** (Admin only)
- **Purpose**: Create new product
- **Responsibilities**: Validate input, upload image, create product
- **Request**: { name, description, price, category, image, stockQuantity }
- **Response**: { success, product }

**PUT /api/products/[id]** (Admin only)
- **Purpose**: Update product
- **Responsibilities**: Validate input, update image if provided, update product
- **Request**: { name, description, price, category, image?, stockQuantity }
- **Response**: { success, product }

**DELETE /api/products/[id]** (Admin only)
- **Purpose**: Delete product
- **Responsibilities**: Remove product, delete image, handle cart cleanup
- **Response**: { success }

### 2.3 Cart Routes (`app/api/cart/`)

**GET /api/cart**
- **Purpose**: Get user's cart
- **Responsibilities**: Return cart with items and totals
- **Response**: { cart, items, total }

**POST /api/cart/items**
- **Purpose**: Add item to cart
- **Responsibilities**: Validate stock, add or update cart item
- **Request**: { productId, quantity }
- **Response**: { success, cart }

**PUT /api/cart/items/[id]**
- **Purpose**: Update cart item quantity
- **Responsibilities**: Validate stock, update quantity
- **Request**: { quantity }
- **Response**: { success, cart }

**DELETE /api/cart/items/[id]**
- **Purpose**: Remove item from cart
- **Responsibilities**: Delete cart item
- **Response**: { success, cart }

### 2.4 Order Routes (`app/api/orders/`)

**GET /api/orders**
- **Purpose**: Get user's orders (or all orders for admin)
- **Responsibilities**: Return orders based on user role
- **Response**: { orders }

**GET /api/orders/[id]**
- **Purpose**: Get single order
- **Responsibilities**: Return order details, verify ownership
- **Response**: { order }

**POST /api/orders**
- **Purpose**: Create new order
- **Responsibilities**: Validate cart, create order, update stock, clear cart
- **Request**: { shippingAddress }
- **Response**: { success, order }

**PUT /api/orders/[id]/status** (Admin only)
- **Purpose**: Update order status
- **Responsibilities**: Update status, record timestamp
- **Request**: { status }
- **Response**: { success, order }

### 2.5 Upload Routes (`app/api/upload/`)

**POST /api/upload/image**
- **Purpose**: Upload product image
- **Responsibilities**: Validate file, upload to cloud storage, return URL
- **Request**: FormData with image file
- **Response**: { success, url }

---

## 3. Service Layer (Domain Services)

### AuthService
- **Purpose**: Authentication and authorization business logic
- **Responsibilities**:
  - User registration with password hashing
  - User authentication and JWT generation
  - Token validation and user retrieval
  - Role-based access control
- **Domain**: User authentication and authorization

### ProductService
- **Purpose**: Product management business logic
- **Responsibilities**:
  - Product CRUD operations
  - Product search and filtering
  - Stock management
  - Image upload coordination
- **Domain**: Product catalog management

### CartService
- **Purpose**: Shopping cart business logic
- **Responsibilities**:
  - Cart item management
  - Cart total calculations
  - Stock validation for cart items
  - Cart persistence
- **Domain**: Shopping cart operations

### OrderService
- **Purpose**: Order processing business logic
- **Responsibilities**:
  - Order creation with stock deduction
  - Order retrieval and filtering
  - Order status management
  - Transaction coordination (order + stock + cart)
- **Domain**: Order lifecycle management

### ImageService
- **Purpose**: Image upload and management
- **Responsibilities**:
  - Image upload to cloud storage
  - Image URL generation
  - Image deletion
  - File validation
- **Domain**: Media management

---

## 4. Data Layer (Prisma Models)

### User Model
- **Purpose**: User account data
- **Fields**: id, email, password, role, createdAt, updatedAt
- **Relationships**: Has many Cart, Has many Order

### Product Model
- **Purpose**: Product catalog data
- **Fields**: id, name, description, price, category, imageUrl, stockQuantity, createdAt, updatedAt
- **Relationships**: Has many CartItem, Has many OrderItem

### Cart Model
- **Purpose**: User shopping cart
- **Fields**: id, userId, createdAt, updatedAt
- **Relationships**: Belongs to User, Has many CartItem

### CartItem Model
- **Purpose**: Items in shopping cart
- **Fields**: id, cartId, productId, quantity, createdAt, updatedAt
- **Relationships**: Belongs to Cart, Belongs to Product

### Order Model
- **Purpose**: Customer orders
- **Fields**: id, userId, status, total, shippingAddress, createdAt, updatedAt
- **Relationships**: Belongs to User, Has many OrderItem

### OrderItem Model
- **Purpose**: Items in an order
- **Fields**: id, orderId, productId, quantity, price, createdAt
- **Relationships**: Belongs to Order, Belongs to Product

---

## 5. Utility Components

### Middleware (`middleware/`)

**authMiddleware**
- **Purpose**: Authentication verification
- **Responsibilities**: Verify JWT token, attach user to request
- **Usage**: Protect API routes

**adminMiddleware**
- **Purpose**: Admin role verification
- **Responsibilities**: Check user role is admin
- **Usage**: Protect admin-only routes

**errorMiddleware**
- **Purpose**: Centralized error handling
- **Responsibilities**: Catch errors, format responses, log errors
- **Usage**: Global error handler

### Validators (`lib/validators/`)

**authValidator**
- **Purpose**: Authentication input validation
- **Responsibilities**: Validate email format, password strength

**productValidator**
- **Purpose**: Product input validation
- **Responsibilities**: Validate product fields, price, stock

**cartValidator**
- **Purpose**: Cart input validation
- **Responsibilities**: Validate quantity, product existence

**orderValidator**
- **Purpose**: Order input validation
- **Responsibilities**: Validate shipping address fields

### Utilities (`lib/utils/`)

**jwt**
- **Purpose**: JWT token operations
- **Responsibilities**: Generate, verify, decode tokens

**password**
- **Purpose**: Password hashing operations
- **Responsibilities**: Hash passwords, compare passwords

**prisma**
- **Purpose**: Prisma client singleton
- **Responsibilities**: Provide database client instance

**cloudStorage**
- **Purpose**: Cloud storage operations
- **Responsibilities**: Upload, delete files from cloud storage

---

## Component Count Summary

- **Pages**: 10 (8 customer + 2 admin)
- **Feature Components**: 18 (auth: 3, products: 6, cart: 3, orders: 4, shared: 2)
- **Shared Components**: 8
- **API Routes**: 15 endpoints across 5 feature areas
- **Services**: 5 domain services
- **Database Models**: 6 Prisma models
- **Middleware**: 3 middleware functions
- **Validators**: 4 validator modules
- **Utilities**: 4 utility modules

**Total Components**: 73

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
