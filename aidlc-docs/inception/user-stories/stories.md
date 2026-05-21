# User Stories

## Overview
This document contains user stories for the E-Commerce website, organized by feature area. Each story follows the format: "As a [persona], I want [goal] so that [benefit]" and includes acceptance criteria with MoSCoW prioritization.

**Story Organization**: Feature-Based  
**Acceptance Criteria Format**: Checklist  
**Prioritization Method**: MoSCoW (Must have, Should have, Could have, Won't have)  
**Story Size Target**: 1-2 days implementation

---

## Table of Contents
1. [Authentication & User Management](#1-authentication--user-management) (5 stories)
2. [Product Management (Admin)](#2-product-management-admin) (5 stories)
3. [Product Discovery (Customer)](#3-product-discovery-customer) (5 stories)
4. [Shopping Cart](#4-shopping-cart) (4 stories)
5. [Checkout & Orders](#5-checkout--orders) (5 stories)

**Total Stories**: 24

---

## 1. Authentication & User Management

### Story 1.1: User Registration
**Priority**: MUST HAVE

**As a** Customer  
**I want** to register for an account with my email and password  
**So that** I can access the shopping features and place orders

**Acceptance Criteria**:
- [ ] Registration form accepts email and password
- [ ] System validates email format
- [ ] System checks email uniqueness (no duplicate accounts)
- [ ] Password must be at least 6 characters
- [ ] Passwords are hashed before storage (bcrypt)
- [ ] Successful registration creates user account with Customer role
- [ ] User is redirected to login page after successful registration
- [ ] Error messages display for invalid email or duplicate email
- [ ] Error message displays if password is too short
- [ ] Link to login page is available for existing users

**Technical Notes**: JWT authentication, HttpOnly cookies, Prisma ORM for database

---

### Story 1.2: User Login
**Priority**: MUST HAVE

**As a** Customer or Admin  
**I want** to login with my email and password  
**I want** to login with my email and password  
**So that** I can access my account and use role-specific features

**Acceptance Criteria**:
- [ ] Login form accepts email and password
- [ ] System authenticates credentials against database
- [ ] JWT token is generated upon successful authentication
- [ ] JWT token is stored in HttpOnly cookie
- [ ] User session persists across page refreshes
- [ ] Customer users are redirected to products page after login
- [ ] Admin users are redirected to admin dashboard after login
- [ ] Error message displays for invalid credentials
- [ ] Link to registration page is available for new users
- [ ] Failed login attempts do not reveal whether email exists

**Technical Notes**: JWT with HttpOnly cookies, role-based redirection

---

### Story 1.3: User Logout
**Priority**: MUST HAVE

**As a** Customer or Admin  
**I want** to logout of my account  
**So that** I can securely end my session

**Acceptance Criteria**:
- [ ] Logout button is accessible from navigation
- [ ] Clicking logout clears authentication token
- [ ] HttpOnly cookie is removed
- [ ] User session is terminated
- [ ] User is redirected to login page
- [ ] Attempting to access protected pages after logout redirects to login
- [ ] Cart data persists in database for logged-in users (not lost on logout)

**Technical Notes**: Clear JWT cookie, maintain cart persistence in database

---

### Story 1.4: Protected Routes (Customer)
**Priority**: MUST HAVE

**As a** Customer  
**I want** cart and checkout features to require authentication  
**So that** my shopping data is secure and persistent

**Acceptance Criteria**:
- [ ] Unauthenticated users can browse products
- [ ] Unauthenticated users cannot access cart page
- [ ] Unauthenticated users cannot access checkout page
- [ ] Unauthenticated users cannot access orders page
- [ ] Attempting to access protected pages redirects to login
- [ ] After login, user is redirected to originally requested page
- [ ] Add to cart button prompts login for unauthenticated users

**Technical Notes**: Route middleware for authentication checks

---

### Story 1.5: Admin Access Control
**Priority**: MUST HAVE

**As an** Admin  
**I want** product management and order management features restricted to admin role  
**So that** only authorized users can modify products and orders

**Acceptance Criteria**:
- [ ] Admin routes check user role on every request
- [ ] Customer users cannot access admin product management
- [ ] Customer users cannot access admin order management
- [ ] Attempting to access admin routes as customer returns 403 error
- [ ] Admin users can access all customer features
- [ ] Role is verified server-side (not just client-side hiding)

**Technical Notes**: Role-based access control (RBAC) middleware

---

## 2. Product Management (Admin)

### Story 2.1: Add New Product
**Priority**: MUST HAVE

**As an** Admin  
**I want** to add new products to the catalog  
**So that** customers can discover and purchase them

**Acceptance Criteria**:
- [ ] Admin can access product creation form
- [ ] Form includes fields: name, description, price, category, image, stock quantity
- [ ] All fields are validated (required fields, price > 0, stock >= 0)
- [ ] Category is selected from predefined list
- [ ] Image file is uploaded to cloud storage (S3/Cloudinary)
- [ ] Image URL is stored in database
- [ ] Product is saved to database with all details
- [ ] Success message displays after product creation
- [ ] Admin is redirected to product list after creation
- [ ] Error messages display for validation failures
- [ ] Error handling for failed image upload

**Technical Notes**: Cloud storage integration, Prisma ORM, image upload validation

---

### Story 2.2: Edit Existing Product
**Priority**: MUST HAVE

**As an** Admin  
**I want** to update product information  
**So that** I can keep the catalog accurate and up-to-date

**Acceptance Criteria**:
- [ ] Admin can select a product to edit
- [ ] Edit form is pre-populated with current product data
- [ ] All product fields can be updated
- [ ] Product image can be replaced with new upload
- [ ] Old image is replaced in cloud storage when new image uploaded
- [ ] Validation applies to all updated fields
- [ ] Changes are saved to database
- [ ] Success message displays after update
- [ ] Admin is redirected to product list after update
- [ ] Error messages display for validation failures
- [ ] If product is in active carts, changes reflect immediately

**Technical Notes**: Update operation with Prisma, image replacement in cloud storage

---

### Story 2.3: Delete Product
**Priority**: MUST HAVE

**As an** Admin  
**I want** to delete products from the catalog  
**So that** I can remove discontinued or unavailable items

**Acceptance Criteria**:
- [ ] Admin can select a product to delete
- [ ] Confirmation prompt displays before deletion
- [ ] Product is removed from database
- [ ] Product image is removed from cloud storage
- [ ] Product is removed from any active shopping carts
- [ ] Success message displays after deletion
- [ ] Admin remains on product list page
- [ ] Error handling if product is in pending orders (prevent deletion or handle gracefully)
- [ ] Deletion is permanent (no soft delete)

**Technical Notes**: Cascading delete for cart items, cloud storage cleanup

---

### Story 2.4: View All Products (Admin)
**Priority**: MUST HAVE

**As an** Admin  
**I want** to view the complete product inventory  
**So that** I can manage the catalog effectively

**Acceptance Criteria**:
- [ ] Admin can access product management dashboard
- [ ] All products are displayed in a list or table
- [ ] Each product shows: name, price, category, stock quantity, image thumbnail
- [ ] Products can be sorted by name, price, or stock
- [ ] Low stock products are highlighted (stock < threshold)
- [ ] Edit and delete buttons are available for each product
- [ ] Add new product button is prominently displayed
- [ ] Product list supports pagination for large catalogs

**Technical Notes**: Admin dashboard, pagination support

---

### Story 2.5: Upload Product Images
**Priority**: MUST HAVE

**As an** Admin  
**I want** to upload product images to cloud storage  
**So that** product images are reliably hosted and accessible

**Acceptance Criteria**:
- [ ] Image upload field accepts common formats (JPG, PNG, WebP)
- [ ] File size is validated (max size limit enforced)
- [ ] Image is uploaded to cloud storage (AWS S3, Cloudinary, or similar)
- [ ] Cloud storage URL is returned after successful upload
- [ ] URL is stored in database with product record
- [ ] Upload progress indicator displays during upload
- [ ] Error message displays if upload fails
- [ ] Error message displays for invalid file types
- [ ] Error message displays if file exceeds size limit
- [ ] Uploaded images are publicly accessible via URL

**Technical Notes**: Cloud storage SDK integration, file validation, async upload

---

## 3. Product Discovery (Customer)

### Story 3.1: Browse Products
**Priority**: MUST HAVE

**As a** Customer  
**I want** to view all available products  
**So that** I can discover items to purchase

**Acceptance Criteria**:
- [ ] Products page displays all products as cards
- [ ] Each product card shows: image, name, price, stock status
- [ ] Products are displayed in a responsive grid layout
- [ ] Out-of-stock products are visually indicated
- [ ] Product cards are clickable to view details
- [ ] Page loads within 3 seconds
- [ ] Products support pagination for large catalogs
- [ ] Default sorting is by newest products first

**Technical Notes**: Responsive grid with Tailwind CSS, pagination

---

### Story 3.2: Search Products
**Priority**: MUST HAVE

**As a** Customer  
**I want** to search for products by name or description  
**So that** I can quickly find specific items

**Acceptance Criteria**:
- [ ] Search bar is prominently displayed on products page
- [ ] Search works across product name and description fields
- [ ] Search results update dynamically as user types
- [ ] Search is case-insensitive
- [ ] Partial matches are included in results
- [ ] Search results display in same card format as browse view
- [ ] Message displays if no products match search
- [ ] Search can be cleared to return to full product list
- [ ] Search persists when navigating back from product details

**Technical Notes**: Full-text search with Prisma, debounced search input

---

### Story 3.3: Filter Products
**Priority**: MUST HAVE

**As a** Customer  
**I want** to filter products by category, price range, and stock status  
**So that** I can narrow down products to my preferences

**Acceptance Criteria**:
- [ ] Filter panel displays category, price range, and stock status options
- [ ] Category filter shows all predefined categories
- [ ] Price range filter allows min and max price input
- [ ] Stock status filter includes "In Stock" and "Out of Stock" options
- [ ] Multiple filters can be applied simultaneously
- [ ] Filtered results update in real-time
- [ ] Active filters are visually indicated
- [ ] Filters can be cleared individually or all at once
- [ ] Filter state persists when navigating back from product details
- [ ] Message displays if no products match filter criteria

**Technical Notes**: Combined filter logic, real-time updates

---

### Story 3.4: Sort Products
**Priority**: SHOULD HAVE

**As a** Customer  
**I want** to sort products by price, name, or date  
**So that** I can organize products according to my preferences

**Acceptance Criteria**:
- [ ] Sort dropdown is available on products page
- [ ] Sort options include: Price (Low to High), Price (High to Low), Name (A-Z), Name (Z-A), Newest, Oldest
- [ ] Selecting a sort option reorders products immediately
- [ ] Sort works in combination with search and filters
- [ ] Current sort selection is visually indicated
- [ ] Sort state persists when navigating back from product details

**Technical Notes**: Client-side or server-side sorting with Prisma

---

### Story 3.5: View Product Details
**Priority**: MUST HAVE

**As a** Customer  
**I want** to view detailed information about a product  
**So that** I can make an informed purchase decision

**Acceptance Criteria**:
- [ ] Clicking product card navigates to product details page
- [ ] Details page shows: full-size image, name, description, price, category, stock quantity, stock status
- [ ] Stock status clearly indicates "In Stock" or "Out of Stock"
- [ ] Quantity selector is available (default: 1)
- [ ] Add to Cart button is prominently displayed
- [ ] Add to Cart button is disabled if product is out of stock
- [ ] Back button or link returns to products page
- [ ] Page is responsive on mobile and desktop
- [ ] For authenticated users, Add to Cart button is functional
- [ ] For unauthenticated users, Add to Cart button prompts login

**Technical Notes**: Dynamic routing for product ID, responsive layout

---

## 4. Shopping Cart

### Story 4.1: Add Product to Cart
**Priority**: MUST HAVE

**As a** Customer  
**I want** to add products to my shopping cart  
**So that** I can collect items before checkout

**Acceptance Criteria**:
- [ ] Add to Cart button is available on product details page
- [ ] User must be authenticated to add to cart
- [ ] User can select quantity before adding (default: 1)
- [ ] System validates stock availability before adding
- [ ] Cannot add more than available stock quantity
- [ ] Cannot add out-of-stock products
- [ ] Cart item is saved to database (persists across sessions)
- [ ] Success message displays after adding to cart
- [ ] Cart icon updates to show item count
- [ ] If product already in cart, quantity is increased
- [ ] Error message displays if stock is insufficient
- [ ] Error message displays if product is out of stock

**Technical Notes**: Database-backed cart with Prisma, stock validation

---

### Story 4.2: View Shopping Cart
**Priority**: MUST HAVE

**As a** Customer  
**I want** to view all items in my shopping cart  
**So that** I can review my selections before checkout

**Acceptance Criteria**:
- [ ] Cart page displays all cart items
- [ ] Each item shows: image, name, price, quantity, subtotal
- [ ] Item subtotal is calculated as price × quantity
- [ ] Cart total is calculated as sum of all subtotals
- [ ] Cart total updates automatically when quantities change
- [ ] Empty cart message displays if no items
- [ ] Continue Shopping button returns to products page
- [ ] Proceed to Checkout button is available (disabled if cart empty)
- [ ] Cart data persists across sessions (loaded from database)
- [ ] Stock warnings display if any item has low stock

**Technical Notes**: Real-time total calculation, database persistence

---

### Story 4.3: Update Cart Quantity
**Priority**: MUST HAVE

**As a** Customer  
**I want** to increase or decrease product quantities in my cart  
**So that** I can adjust my order before checkout

**Acceptance Criteria**:
- [ ] Quantity controls (+ and -) are available for each cart item
- [ ] Clicking + increases quantity by 1
- [ ] Clicking - decreases quantity by 1
- [ ] Quantity cannot go below 1
- [ ] Quantity cannot exceed available stock
- [ ] Subtotal updates immediately when quantity changes
- [ ] Cart total updates immediately when quantity changes
- [ ] Updated quantity is saved to database
- [ ] Error message displays if requested quantity exceeds stock
- [ ] Low stock warning displays when quantity approaches stock limit
- [ ] Manual quantity input is validated (positive integers only)

**Technical Notes**: Real-time updates, stock validation, database sync

---

### Story 4.4: Remove Product from Cart
**Priority**: MUST HAVE

**As a** Customer  
**I want** to remove products from my cart  
**So that** I can eliminate items I no longer want

**Acceptance Criteria**:
- [ ] Remove button is available for each cart item
- [ ] Clicking remove deletes item from cart
- [ ] Item is removed from database
- [ ] Cart display updates immediately
- [ ] Cart total recalculates after removal
- [ ] Cart item count updates in navigation
- [ ] Confirmation prompt displays before removal (optional)
- [ ] Success message displays after removal
- [ ] If last item removed, empty cart message displays

**Technical Notes**: Database delete operation, real-time UI update

---

## 5. Checkout & Orders

### Story 5.1: Enter Shipping Address
**Priority**: MUST HAVE

**As a** Customer  
**I want** to provide my shipping address during checkout  
**So that** my order can be delivered

**Acceptance Criteria**:
- [ ] Checkout page displays shipping address form
- [ ] Form includes fields: full name, street address, city, state/province, postal code, country, phone number
- [ ] All fields are required and validated
- [ ] Postal code format is validated
- [ ] Phone number format is validated
- [ ] Field-level validation displays errors immediately
- [ ] Error messages are user-friendly and specific
- [ ] Form data is retained if user navigates away and returns
- [ ] Continue to Order Summary button is available
- [ ] Cannot proceed if validation fails

**Technical Notes**: Form validation with React Hook Form or similar, field-level error display

---

### Story 5.2: Review Order Summary
**Priority**: MUST HAVE

**As a** Customer  
**I want** to review my complete order before placing it  
**So that** I can verify all details are correct

**Acceptance Criteria**:
- [ ] Order summary displays all cart items with quantities and prices
- [ ] Subtotal for each item is shown
- [ ] Order total is prominently displayed
- [ ] Shipping address is displayed for review
- [ ] Edit Cart button allows returning to cart
- [ ] Edit Address button allows returning to address form
- [ ] Place Order button is prominently displayed
- [ ] Stock availability is validated before displaying summary
- [ ] Warning displays if any item is out of stock
- [ ] Cannot proceed to order placement if stock insufficient

**Technical Notes**: Final stock validation, order preview

---

### Story 5.3: Place Order
**Priority**: MUST HAVE

**As a** Customer  
**I want** to place my order  
**So that** my purchase is processed and recorded

**Acceptance Criteria**:
- [ ] Place Order button submits order
- [ ] System validates stock availability one final time
- [ ] Order record is created in database with unique order ID
- [ ] Order includes: user ID, order items, quantities, prices, shipping address, total, timestamp
- [ ] Order status is set to "Pending"
- [ ] Product stock quantities are decremented by ordered amounts
- [ ] User's cart is cleared after successful order
- [ ] Order confirmation page displays with order ID
- [ ] Confirmation message includes order details
- [ ] User can navigate to order history from confirmation
- [ ] Error message displays if stock becomes unavailable during checkout
- [ ] Error handling for database failures

**Technical Notes**: Transaction to ensure atomicity (order creation + stock update + cart clear), Prisma transactions

---

### Story 5.4: View Order History (Customer)
**Priority**: MUST HAVE

**As a** Customer  
**I want** to view my past orders  
**So that** I can track my purchase history and order status

**Acceptance Criteria**:
- [ ] Orders page displays all user's orders
- [ ] Orders are sorted by date (newest first)
- [ ] Each order shows: order ID, date, status, total
- [ ] Clicking an order expands to show order details
- [ ] Order details include: all items, quantities, prices, shipping address
- [ ] Order status is clearly displayed (Pending or Delivered)
- [ ] Empty state message displays if no orders exist
- [ ] Page is accessible from navigation menu

**Technical Notes**: Query user's orders with Prisma, expandable order details

---

### Story 5.5: Manage Order Status (Admin)
**Priority**: MUST HAVE

**As an** Admin  
**I want** to view all orders and update their status  
**So that** I can manage order fulfillment

**Acceptance Criteria**:
- [ ] Admin can access order management dashboard
- [ ] All orders from all customers are displayed
- [ ] Orders are sorted by date (newest first)
- [ ] Each order shows: order ID, customer email, date, status, total
- [ ] Clicking an order expands to show full details
- [ ] Order details include: all items, quantities, prices, shipping address
- [ ] Status dropdown allows changing status (Pending → Delivered)
- [ ] Status change is saved to database immediately
- [ ] Status change timestamp is recorded
- [ ] Filter options available: All Orders, Pending, Delivered
- [ ] Search by order ID or customer email is available

**Technical Notes**: Admin dashboard, status update with Prisma, timestamp tracking

---

## Story Summary

### By Priority
- **MUST HAVE**: 22 stories
- **SHOULD HAVE**: 1 story
- **COULD HAVE**: 0 stories
- **WON'T HAVE**: 0 stories (explicitly excluded features documented in requirements)

### By Persona
- **Customer (Sarah)**: 16 stories
- **Admin (Michael)**: 6 stories
- **Both**: 2 stories (Login, Logout)

### By Feature Area
- Authentication & User Management: 5 stories
- Product Management (Admin): 5 stories
- Product Discovery (Customer): 5 stories
- Shopping Cart: 4 stories
- Checkout & Orders: 5 stories

---

## INVEST Criteria Compliance

All stories have been validated against INVEST principles:
- ✅ **Independent**: Stories can be developed in any order (with minimal dependencies)
- ✅ **Negotiable**: Implementation details are flexible
- ✅ **Valuable**: Each story provides clear user value
- ✅ **Estimable**: Stories are sized for 1-2 days implementation
- ✅ **Small**: Stories are appropriately scoped
- ✅ **Testable**: Acceptance criteria enable clear testing

---

## Requirements Traceability

All functional requirements from requirements.md are covered by user stories:
- FR-1.x (User Management) → Stories 1.1-1.5
- FR-2.x (Product Management) → Stories 2.1-2.5
- FR-3.x (Product Listing) → Stories 3.1-3.5
- FR-4.x (Product Details) → Story 3.5
- FR-5.x (Shopping Cart) → Stories 4.1-4.4
- FR-6.x (Checkout) → Stories 5.1-5.3
- FR-7.x (Order Management) → Stories 5.4-5.5
- FR-8.x (Page Structure) → Covered across all stories

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-20  
**Status**: Complete
