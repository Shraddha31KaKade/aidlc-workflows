# Service Layer Design

## Overview
This document defines the service layer architecture using domain-driven design principles. Services encapsulate business logic, orchestrate operations, and manage database access.

---

## Service Architecture Principles

### Domain-Driven Design
- Services organized around business domains
- Rich domain models with business logic
- Clear bounded contexts
- Domain events for cross-service communication

### Service Responsibilities
- **Business Logic**: Encapsulate all business rules
- **Transaction Management**: Coordinate database transactions
- **Validation**: Validate inputs before processing
- **Error Handling**: Provide consistent error responses
- **Database Access**: All Prisma operations go through services

---

## 1. AuthService

### Purpose
Manages user authentication, authorization, and account operations

### Domain
User identity and access management

### Responsibilities
- User registration with secure password hashing
- User authentication and JWT token generation
- Token validation and user session management
- Role-based access control (RBAC)
- Password security enforcement

### Public Methods

#### `register(email: string, password: string): Promise<User>`
- **Purpose**: Register new user account
- **Business Rules**:
  - Email must be unique
  - Password must meet minimum requirements (6 characters)
  - Default role is 'customer'
  - Password must be hashed before storage
- **Returns**: Created user object (without password)
- **Throws**: ValidationError, DuplicateEmailError

#### `login(email: string, password: string): Promise<{ user: User, token: string }>`
- **Purpose**: Authenticate user and generate JWT
- **Business Rules**:
  - Email and password must match database record
  - Password comparison uses secure hashing
  - JWT token includes user ID and role
  - Token expiration set to 7 days
- **Returns**: User object and JWT token
- **Throws**: AuthenticationError

#### `validateToken(token: string): Promise<User>`
- **Purpose**: Validate JWT token and return user
- **Business Rules**:
  - Token must be valid and not expired
  - User must still exist in database
  - User account must be active
- **Returns**: User object
- **Throws**: InvalidTokenError, UserNotFoundError

#### `getUserById(id: string): Promise<User>`
- **Purpose**: Retrieve user by ID
- **Returns**: User object
- **Throws**: UserNotFoundError

#### `checkAdminRole(userId: string): Promise<boolean>`
- **Purpose**: Verify user has admin role
- **Returns**: Boolean indicating admin status
- **Throws**: UserNotFoundError

### Dependencies
- Prisma Client (User model)
- bcrypt (password hashing)
- jsonwebtoken (JWT operations)

---

## 2. ProductService

### Purpose
Manages product catalog operations and inventory

### Domain
Product catalog and inventory management

### Responsibilities
- Product CRUD operations
- Product search and filtering
- Stock level management
- Product image coordination
- Category management

### Public Methods

#### `getAllProducts(filters?: ProductFilters): Promise<Product[]>`
- **Purpose**: Retrieve products with optional filtering
- **Business Rules**:
  - Support search by name/description
  - Filter by category, price range, stock status
  - Sort by price, name, date
  - Return only active products
- **Parameters**: 
  - filters: { search?, category?, minPrice?, maxPrice?, inStock?, sortBy? }
- **Returns**: Array of products
- **Throws**: None (returns empty array if no matches)

#### `getProductById(id: string): Promise<Product>`
- **Purpose**: Retrieve single product by ID
- **Returns**: Product object
- **Throws**: ProductNotFoundError

#### `createProduct(data: CreateProductDTO): Promise<Product>`
- **Purpose**: Create new product (Admin only)
- **Business Rules**:
  - All required fields must be provided
  - Price must be positive
  - Stock quantity must be non-negative
  - Category must be from predefined list
  - Image must be uploaded to cloud storage
- **Parameters**:
  - data: { name, description, price, category, imageFile, stockQuantity }
- **Returns**: Created product
- **Throws**: ValidationError, ImageUploadError

#### `updateProduct(id: string, data: UpdateProductDTO): Promise<Product>`
- **Purpose**: Update existing product (Admin only)
- **Business Rules**:
  - Product must exist
  - Price must be positive if provided
  - Stock quantity must be non-negative if provided
  - If new image provided, old image is replaced
- **Parameters**:
  - data: { name?, description?, price?, category?, imageFile?, stockQuantity? }
- **Returns**: Updated product
- **Throws**: ProductNotFoundError, ValidationError

#### `deleteProduct(id: string): Promise<void>`
- **Purpose**: Delete product (Admin only)
- **Business Rules**:
  - Product must exist
  - Remove from all active carts
  - Delete product image from cloud storage
  - Cannot delete if in pending orders
- **Throws**: ProductNotFoundError, ProductInUseError

#### `checkStockAvailability(productId: string, quantity: number): Promise<boolean>`
- **Purpose**: Verify sufficient stock available
- **Returns**: Boolean indicating availability
- **Throws**: ProductNotFoundError

#### `decrementStock(productId: string, quantity: number): Promise<void>`
- **Purpose**: Reduce stock quantity (used during order placement)
- **Business Rules**:
  - Product must exist
  - Sufficient stock must be available
  - Stock cannot go negative
- **Throws**: ProductNotFoundError, InsufficientStockError

### Dependencies
- Prisma Client (Product model)
- ImageService (image upload/delete)
- CartService (cart cleanup on delete)

---

## 3. CartService

### Purpose
Manages shopping cart operations and calculations

### Domain
Shopping cart lifecycle and item management

### Responsibilities
- Cart item CRUD operations
- Cart total calculations
- Stock validation for cart items
- Cart persistence across sessions
- Cart cleanup operations

### Public Methods

#### `getCart(userId: string): Promise<CartWithItems>`
- **Purpose**: Retrieve user's cart with all items
- **Business Rules**:
  - Create cart if doesn't exist
  - Include product details for each item
  - Calculate subtotals and total
  - Check stock availability for each item
- **Returns**: Cart with items array and calculated totals
- **Throws**: None (creates cart if needed)

#### `addItem(userId: string, productId: string, quantity: number): Promise<CartWithItems>`
- **Purpose**: Add product to cart or update quantity
- **Business Rules**:
  - Product must exist
  - Quantity must be positive
  - Check stock availability
  - If item exists, increment quantity
  - If item doesn't exist, create new cart item
  - Cannot exceed available stock
- **Returns**: Updated cart with items
- **Throws**: ProductNotFoundError, InsufficientStockError, ValidationError

#### `updateItemQuantity(userId: string, cartItemId: string, quantity: number): Promise<CartWithItems>`
- **Purpose**: Update cart item quantity
- **Business Rules**:
  - Cart item must belong to user
  - Quantity must be at least 1
  - Check stock availability
  - Cannot exceed available stock
- **Returns**: Updated cart with items
- **Throws**: CartItemNotFoundError, InsufficientStockError, ValidationError

#### `removeItem(userId: string, cartItemId: string): Promise<CartWithItems>`
- **Purpose**: Remove item from cart
- **Business Rules**:
  - Cart item must belong to user
  - Delete cart item record
- **Returns**: Updated cart with items
- **Throws**: CartItemNotFoundError

#### `calculateTotal(cartItems: CartItem[]): number`
- **Purpose**: Calculate cart total
- **Business Rules**:
  - Sum of (price × quantity) for all items
  - Round to 2 decimal places
- **Returns**: Total amount

#### `clearCart(userId: string): Promise<void>`
- **Purpose**: Remove all items from cart
- **Business Rules**:
  - Delete all cart items for user
  - Keep cart record
- **Throws**: None

#### `validateCartStock(userId: string): Promise<{ valid: boolean, issues: StockIssue[] }>`
- **Purpose**: Validate all cart items have sufficient stock
- **Returns**: Validation result with any stock issues
- **Throws**: None

### Dependencies
- Prisma Client (Cart, CartItem models)
- ProductService (stock validation)

---

## 4. OrderService

### Purpose
Manages order lifecycle from creation to fulfillment

### Domain
Order processing and management

### Responsibilities
- Order creation with transaction coordination
- Stock deduction during order placement
- Order retrieval and filtering
- Order status management
- Cart clearing after order

### Public Methods

#### `createOrder(userId: string, shippingAddress: ShippingAddress): Promise<Order>`
- **Purpose**: Create new order from user's cart
- **Business Rules**:
  - User must have items in cart
  - Validate all cart items have sufficient stock
  - Create order record with status 'Pending'
  - Create order items from cart items
  - Deduct stock quantities for all products
  - Clear user's cart
  - All operations must be in single transaction
- **Parameters**:
  - shippingAddress: { fullName, street, city, state, postalCode, country, phone }
- **Returns**: Created order with items
- **Throws**: EmptyCartError, InsufficientStockError, ValidationError

#### `getOrdersByUser(userId: string): Promise<Order[]>`
- **Purpose**: Retrieve all orders for a user
- **Business Rules**:
  - Return orders in reverse chronological order (newest first)
  - Include order items with product details
- **Returns**: Array of orders
- **Throws**: None (returns empty array if no orders)

#### `getAllOrders(filters?: OrderFilters): Promise<Order[]>`
- **Purpose**: Retrieve all orders (Admin only)
- **Business Rules**:
  - Support filtering by status
  - Support search by order ID or customer email
  - Return in reverse chronological order
  - Include customer information
- **Parameters**:
  - filters: { status?, search? }
- **Returns**: Array of orders
- **Throws**: None

#### `getOrderById(orderId: string, userId?: string): Promise<Order>`
- **Purpose**: Retrieve single order
- **Business Rules**:
  - If userId provided, verify order belongs to user
  - Include order items with product details
  - Include shipping address
- **Returns**: Order object
- **Throws**: OrderNotFoundError, UnauthorizedError

#### `updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order>`
- **Purpose**: Update order status (Admin only)
- **Business Rules**:
  - Order must exist
  - Status must be valid ('Pending' or 'Delivered')
  - Record status change timestamp
  - Cannot change from 'Delivered' back to 'Pending'
- **Returns**: Updated order
- **Throws**: OrderNotFoundError, InvalidStatusError

### Dependencies
- Prisma Client (Order, OrderItem models)
- CartService (cart validation and clearing)
- ProductService (stock deduction)

---

## 5. ImageService

### Purpose
Manages image upload and storage operations

### Domain
Media asset management

### Responsibilities
- Image upload to cloud storage
- Image URL generation
- Image deletion
- File validation
- Storage coordination

### Public Methods

#### `uploadImage(file: File): Promise<string>`
- **Purpose**: Upload image to cloud storage
- **Business Rules**:
  - Validate file type (JPG, PNG, WebP only)
  - Validate file size (max 5MB)
  - Generate unique filename
  - Upload to cloud storage (AWS S3, Cloudinary, etc.)
  - Return public URL
- **Returns**: Image URL
- **Throws**: InvalidFileTypeError, FileTooLargeError, UploadError

#### `deleteImage(url: string): Promise<void>`
- **Purpose**: Delete image from cloud storage
- **Business Rules**:
  - Extract file key from URL
  - Delete from cloud storage
  - Handle errors gracefully (don't fail if already deleted)
- **Throws**: None (logs errors but doesn't throw)

#### `validateImageFile(file: File): boolean`
- **Purpose**: Validate image file before upload
- **Business Rules**:
  - Check file type
  - Check file size
- **Returns**: Boolean indicating validity
- **Throws**: None

### Dependencies
- Cloud Storage SDK (AWS S3, Cloudinary, etc.)

---

## Service Interaction Patterns

### Transaction Coordination
Services coordinate complex operations that span multiple database operations:

**Example: Order Creation**
```
OrderService.createOrder()
  ├─> CartService.validateCartStock()
  ├─> CartService.getCart()
  ├─> ProductService.decrementStock() (for each item)
  ├─> Create Order record
  ├─> Create OrderItem records
  └─> CartService.clearCart()
  
All within single Prisma transaction
```

### Service Dependencies
```
API Routes
    ↓
Services (Business Logic)
    ↓
Prisma Client (Database)
```

**Dependency Flow**:
- API Routes call Services
- Services call other Services for orchestration
- Services call Prisma for database operations
- Services never call API Routes (unidirectional)

### Error Propagation
- Services throw domain-specific errors
- API Routes catch service errors
- Error middleware formats responses
- Centralized error handling ensures consistency

---

## Service Implementation Notes

### Database Transactions
Use Prisma transactions for operations that must be atomic:
- Order creation (order + items + stock + cart clear)
- Product deletion (product + cart cleanup + image delete)

### Validation Strategy
- Input validation at service layer
- Business rule validation at service layer
- Database constraints as final safety net

### Error Handling
Services throw typed errors:
- `ValidationError` - Invalid input
- `NotFoundError` - Resource doesn't exist
- `UnauthorizedError` - Permission denied
- `BusinessRuleError` - Business logic violation

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
