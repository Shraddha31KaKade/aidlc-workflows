# Business Logic Model - Unit 2: Product Management

## Overview
This document defines the business workflows, decision points, and logic for Unit 2 (Product Management), covering both admin product management and customer product discovery.

**Unit**: Unit 2 - Product Management  
**Stories**: 10 (Stories 2.1-2.5, 3.1-3.5)

---

## Workflows

### Workflow 1: Create Product (Admin)

**Trigger**: Admin submits product creation form  
**Actor**: Admin  
**Story**: Story 2.1 (Add New Product)

**Steps**:
1. Admin navigates to admin products page
2. Admin clicks "Add New Product" button
3. Product form modal/page opens
4. Admin fills in product details:
   - Name (text input)
   - Description (textarea)
   - Price (number input)
   - Category (dropdown)
   - Image (file upload)
   - Stock quantity (number input)
5. Admin uploads product image
6. System validates image (format, size)
7. System uploads image to local filesystem
8. System generates image URL
9. Admin submits form
10. System validates all fields
11. System checks name uniqueness
12. System creates product in database
13. System displays success message
14. System redirects to product list

**Decision Points**:
- **DP-1**: Is image valid? (format, size)
  - Yes → Upload image
  - No → Show error, allow re-upload
- **DP-2**: Are all fields valid?
  - Yes → Check name uniqueness
  - No → Show validation errors
- **DP-3**: Is product name unique?
  - Yes → Create product
  - No → Show "Name already exists" error

**Business Rules Applied**: BR-1, BR-2, BR-3, BR-4, BR-5, BR-6, BR-7

---

### Workflow 2: Update Product (Admin)

**Trigger**: Admin submits product update form  
**Actor**: Admin  
**Story**: Story 2.2 (Edit Existing Product)

**Steps**:
1. Admin navigates to admin products page
2. Admin clicks "Edit" button on a product
3. Product form opens pre-filled with current data
4. Admin modifies desired fields
5. If new image uploaded:
   - System validates new image
   - System uploads new image
   - System deletes old image from filesystem
   - System updates image URL
6. Admin submits form
7. System validates modified fields
8. System checks name uniqueness (if name changed)
9. System updates product in database
10. System displays success message
11. System redirects to product list

**Decision Points**:
- **DP-4**: Is new image uploaded?
  - Yes → Validate, upload, delete old image
  - No → Keep existing image URL
- **DP-5**: Are modified fields valid?
  - Yes → Check name uniqueness (if changed)
  - No → Show validation errors
- **DP-6**: Is name unique (if changed)?
  - Yes → Update product
  - No → Show "Name already exists" error

**Business Rules Applied**: BR-1, BR-2, BR-3, BR-4, BR-5, BR-6, BR-7

---

### Workflow 3: Delete Product (Admin)

**Trigger**: Admin confirms product deletion  
**Actor**: Admin  
**Story**: Story 2.3 (Delete Product)

**Steps**:
1. Admin navigates to admin products page
2. Admin clicks "Delete" button on a product
3. System displays confirmation modal with product details
4. Admin confirms deletion
5. System deletes product image from filesystem
6. System deletes related cart items (cascade)
7. System deletes product from database
8. System displays success message
9. System refreshes product list

**Decision Points**:
- **DP-7**: Does admin confirm deletion?
  - Yes → Delete product
  - No → Cancel, close modal

**Business Rules Applied**: BR-8, BR-9

---

### Workflow 4: Browse Products (Customer)

**Trigger**: Customer navigates to products page  
**Actor**: Customer  
**Story**: Story 3.1 (Browse Products)

**Steps**:
1. Customer navigates to /products
2. System fetches products from database (default: newest first, page 1, 10 items)
3. System calculates stock status for each product
4. System formats prices for display
5. System renders product grid
6. Customer views product cards
7. Customer can click pagination to load more pages

**Decision Points**:
- **DP-8**: Are there products to display?
  - Yes → Render product grid
  - No → Show "No products available" message

**Business Rules Applied**: BR-10, BR-11

---

### Workflow 5: Search Products (Customer)

**Trigger**: Customer types in search box  
**Actor**: Customer  
**Story**: Story 3.2 (Search Products)

**Steps**:
1. Customer types search query in search box
2. System debounces input (300ms delay)
3. System sends search query to API
4. System searches product name and description (case-insensitive, partial match)
5. System returns matching products
6. System renders filtered product grid
7. Customer views search results

**Decision Points**:
- **DP-9**: Are there matching products?
  - Yes → Display results
  - No → Show "No products found for '[query]'" message

**Business Rules Applied**: BR-12

---

### Workflow 6: Filter Products (Customer)

**Trigger**: Customer applies filters  
**Actor**: Customer  
**Story**: Story 3.3 (Filter Products)

**Steps**:
1. Customer opens filter panel
2. Customer selects filter options:
   - Category (dropdown)
   - Min price (number input)
   - Max price (number input)
   - Stock status (checkbox: "In Stock Only")
3. System applies filters with AND logic
4. System fetches filtered products from database
5. System renders filtered product grid
6. Customer views filtered results
7. Customer can clear filters to reset

**Decision Points**:
- **DP-10**: Are filters valid? (min <= max price)
  - Yes → Apply filters
  - No → Show validation error
- **DP-11**: Are there matching products?
  - Yes → Display results
  - No → Show "No products match your filters" message

**Business Rules Applied**: BR-13, BR-14

---

### Workflow 7: Sort Products (Customer)

**Trigger**: Customer selects sort option  
**Actor**: Customer  
**Story**: Story 3.4 (Sort Products)

**Steps**:
1. Customer clicks sort dropdown
2. Customer selects sort option:
   - Price: Low to High
   - Price: High to Low
   - Name: A-Z
   - Name: Z-A
   - Newest
   - Oldest
3. System applies sort to current product list
4. System fetches sorted products from database
5. System renders sorted product grid
6. Customer views sorted results

**Decision Points**: None (all sort options are valid)

**Business Rules Applied**: BR-15

---

### Workflow 8: View Product Details (Customer)

**Trigger**: Customer clicks on product card  
**Actor**: Customer  
**Story**: Story 3.5 (View Product Details)

**Steps**:
1. Customer clicks product card
2. System navigates to /products/[id]
3. System fetches product details from database
4. System calculates stock status
5. System formats price for display
6. System renders product details page:
   - Large product image
   - Product name
   - Product description
   - Price
   - Category
   - Stock status
   - Quantity selector (default: 1)
   - Add to Cart button
7. Customer views product details

**Decision Points**:
- **DP-12**: Is product in stock?
  - Yes → Enable Add to Cart button
  - No → Disable Add to Cart button, show "Out of Stock" message
- **DP-13**: Is customer authenticated?
  - Yes → Add to Cart button functional
  - No → Add to Cart button prompts login

**Business Rules Applied**: BR-16, BR-17

---

### Workflow 9: Upload Product Image (Admin)

**Trigger**: Admin selects image file in product form  
**Actor**: Admin  
**Story**: Story 2.5 (Upload Product Images)

**Steps**:
1. Admin clicks image upload field
2. Admin selects image file from filesystem
3. System validates file:
   - Check file type (JPEG, PNG, WebP)
   - Check file size (<= 5MB)
4. System displays image preview
5. System uploads image to /public/uploads/products/
6. System generates unique filename (UUID + extension)
7. System returns image URL
8. System stores URL in form state
9. Admin sees image preview in form

**Decision Points**:
- **DP-14**: Is file type valid?
  - Yes → Check file size
  - No → Show "Invalid file type" error
- **DP-15**: Is file size valid (<= 5MB)?
  - Yes → Upload image
  - No → Show "File too large" error

**Business Rules Applied**: BR-18, BR-19

---

### Workflow 10: View All Products (Admin)

**Trigger**: Admin navigates to admin products page  
**Actor**: Admin  
**Story**: Story 2.4 (View All Products - Admin)

**Steps**:
1. Admin navigates to /admin/products
2. System fetches all products from database
3. System renders products in enhanced table:
   - Columns: Image, Name, Price, Category, Stock, Actions
   - Sortable columns
   - Search bar
   - Filter by category
4. Admin views product list
5. Admin can:
   - Click "Add New Product" button
   - Click "Edit" button on any product
   - Click "Delete" button on any product
   - Search products by name
   - Filter by category
   - Sort by any column

**Decision Points**:
- **DP-16**: Are there products to display?
  - Yes → Render table
  - No → Show "No products yet. Add your first product!" message

**Business Rules Applied**: BR-20

---

## Decision Point Summary

| ID | Decision | Outcomes | Workflow |
|----|----------|----------|----------|
| DP-1 | Is image valid? | Yes/No | Create Product |
| DP-2 | Are all fields valid? | Yes/No | Create Product |
| DP-3 | Is product name unique? | Yes/No | Create Product |
| DP-4 | Is new image uploaded? | Yes/No | Update Product |
| DP-5 | Are modified fields valid? | Yes/No | Update Product |
| DP-6 | Is name unique (if changed)? | Yes/No | Update Product |
| DP-7 | Does admin confirm deletion? | Yes/No | Delete Product |
| DP-8 | Are there products to display? | Yes/No | Browse Products |
| DP-9 | Are there matching products? | Yes/No | Search Products |
| DP-10 | Are filters valid? | Yes/No | Filter Products |
| DP-11 | Are there matching products? | Yes/No | Filter Products |
| DP-12 | Is product in stock? | Yes/No | View Product Details |
| DP-13 | Is customer authenticated? | Yes/No | View Product Details |
| DP-14 | Is file type valid? | Yes/No | Upload Image |
| DP-15 | Is file size valid? | Yes/No | Upload Image |
| DP-16 | Are there products? | Yes/No | View All Products (Admin) |

---

## Business Rules Summary

### BR-1: Product Name Validation
**Rule**: Product name must be 1-200 characters, trimmed, and unique  
**Enforcement**: Zod schema validation + database unique constraint  
**Error**: "Name is required" / "Name already exists"

### BR-2: Product Description Validation
**Rule**: Product description must be 1-2000 characters, trimmed  
**Enforcement**: Zod schema validation  
**Error**: "Description is required" / "Description too long"

### BR-3: Product Price Validation
**Rule**: Price must be > 0 with max 2 decimal places  
**Enforcement**: Zod schema validation  
**Error**: "Price must be greater than 0" / "Price must have max 2 decimals"

### BR-4: Product Category Validation
**Rule**: Category must be one of predefined enum values  
**Enforcement**: Zod enum validation  
**Error**: "Invalid category"

### BR-5: Product Stock Validation
**Rule**: Stock must be integer >= 0  
**Enforcement**: Zod schema validation  
**Error**: "Stock cannot be negative"

### BR-6: Product Image Validation
**Rule**: Image URL must be valid and non-empty  
**Enforcement**: Zod URL validation  
**Error**: "Image is required" / "Invalid image URL"

### BR-7: Product Name Uniqueness
**Rule**: No two products can have the same name  
**Enforcement**: Database unique constraint + pre-check  
**Error**: "A product with this name already exists"

### BR-8: Product Deletion Cascade
**Rule**: Deleting product must delete related cart items  
**Enforcement**: Database cascade delete  
**Effect**: Cart items automatically removed

### BR-9: Product Image Cleanup
**Rule**: Deleting product must delete image file from filesystem  
**Enforcement**: ImageService.deleteImage() before product deletion  
**Effect**: Orphaned images prevented

### BR-10: Product Display Format
**Rule**: Products displayed with formatted price and stock status  
**Enforcement**: ProductResponseDTO transformation  
**Effect**: Consistent display across all views

### BR-11: Default Product Sorting
**Rule**: Products sorted by newest first by default  
**Enforcement**: Default sortBy='newest' in ProductFilterDTO  
**Effect**: Latest products appear first

### BR-12: Product Search Logic
**Rule**: Search matches name OR description (case-insensitive, partial)  
**Enforcement**: Prisma where clause with OR condition  
**Effect**: Flexible search results

### BR-13: Product Filter Logic
**Rule**: Multiple filters applied with AND logic  
**Enforcement**: Prisma where clause with AND condition  
**Effect**: Filters narrow results progressively

### BR-14: Price Range Validation
**Rule**: Min price must be <= max price  
**Enforcement**: Zod refine validation  
**Error**: "Minimum price must be less than or equal to maximum price"

### BR-15: Product Sort Options
**Rule**: Six sort options available (price asc/desc, name asc/desc, newest, oldest)  
**Enforcement**: Zod enum validation + Prisma orderBy  
**Effect**: Flexible product ordering

### BR-16: Stock Status Display
**Rule**: Products show "In Stock" if stock > 0, else "Out of Stock"  
**Enforcement**: getStockStatus() function  
**Effect**: Clear stock availability

### BR-17: Add to Cart Availability
**Rule**: Add to Cart disabled if stock = 0 or user not authenticated  
**Enforcement**: Frontend button state + backend validation  
**Effect**: Prevents invalid cart additions

### BR-18: Image File Type Validation
**Rule**: Only JPEG, PNG, WebP allowed  
**Enforcement**: File MIME type check  
**Error**: "Invalid file type. Please upload JPEG, PNG, or WebP"

### BR-19: Image File Size Validation
**Rule**: Max file size 5MB (5,242,880 bytes)  
**Enforcement**: File size check  
**Error**: "File too large. Maximum size is 5MB"

### BR-20: Admin Product Table Features
**Rule**: Admin table supports search, filter, sort, pagination  
**Enforcement**: Enhanced table component with state management  
**Effect**: Efficient product management

---

## Sequence Diagrams

### Sequence 1: Create Product Flow

```
Admin → ProductForm: Fill product details
Admin → ProductForm: Upload image
ProductForm → ImageService: Validate image
ImageService → Filesystem: Upload image
Filesystem → ImageService: Return image URL
ImageService → ProductForm: Return image URL
Admin → ProductForm: Submit form
ProductForm → ProductValidator: Validate data
ProductValidator → ProductForm: Validation result
ProductForm → ProductService: createProduct(data)
ProductService → Prisma: Check name uniqueness
Prisma → ProductService: Unique check result
ProductService → Prisma: Create product
Prisma → ProductService: Return product
ProductService → ProductForm: Return product
ProductForm → Admin: Show success message
ProductForm → Router: Redirect to product list
```

### Sequence 2: Browse and Filter Products Flow

```
Customer → ProductsPage: Navigate to /products
ProductsPage → ProductService: getProducts(filters)
ProductService → Prisma: Query products with filters
Prisma → ProductService: Return products
ProductService → ProductsPage: Return formatted products
ProductsPage → Customer: Display product grid

Customer → ProductFilters: Apply filters
ProductFilters → ProductsPage: Update filter state
ProductsPage → ProductService: getProducts(newFilters)
ProductService → Prisma: Query with new filters
Prisma → ProductService: Return filtered products
ProductService → ProductsPage: Return formatted products
ProductsPage → Customer: Display filtered results
```

### Sequence 3: View Product Details Flow

```
Customer → ProductCard: Click product
ProductCard → Router: Navigate to /products/[id]
Router → ProductDetailsPage: Load page
ProductDetailsPage → ProductService: getProductById(id)
ProductService → Prisma: Find product by ID
Prisma → ProductService: Return product
ProductService → ProductDetailsPage: Return formatted product
ProductDetailsPage → Customer: Display product details

Customer → AddToCartButton: Click (if authenticated)
AddToCartButton → CartService: addToCart(productId, quantity)
[Cart workflow continues in Unit 3]
```

---

## State Transitions

### Product State Machine

```
[Non-existent] 
    ↓ (Admin creates product)
[Active - In Stock] (stock > 0)
    ↓ (Stock depleted)
[Active - Out of Stock] (stock = 0)
    ↓ (Stock replenished)
[Active - In Stock]
    ↓ (Admin deletes product)
[Deleted]
```

**States**:
- **Non-existent**: Product not yet created
- **Active - In Stock**: Product exists with stock > 0
- **Active - Out of Stock**: Product exists with stock = 0
- **Deleted**: Product removed from database

**Transitions**:
- Create: Non-existent → Active (In Stock or Out of Stock based on initial stock)
- Stock Depletion: In Stock → Out of Stock (when last item ordered)
- Stock Replenishment: Out of Stock → In Stock (when admin updates stock)
- Delete: Any Active state → Deleted

---

## Error Handling

### Validation Errors
- **Field-level errors**: Displayed inline below each form field
- **Form-level errors**: Displayed at top of form
- **Format**: User-friendly messages (not technical)

### API Errors
- **400 Bad Request**: Validation errors, invalid input
- **404 Not Found**: Product not found
- **409 Conflict**: Duplicate product name
- **500 Internal Server Error**: Database or filesystem errors

### User-Facing Error Messages
- "Product name already exists. Please choose a different name."
- "Invalid file type. Please upload JPEG, PNG, or WebP images."
- "File size exceeds 5MB. Please upload a smaller image."
- "Price must be greater than $0.00"
- "Stock quantity cannot be negative"
- "No products found matching your search"
- "No products available in this category"

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-21  
**Status**: Complete

