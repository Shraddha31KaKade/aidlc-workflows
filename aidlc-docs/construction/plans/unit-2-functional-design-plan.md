# Functional Design Plan - Unit 2: Product Management

## Overview
This plan outlines the functional design process for Unit 2, which implements product catalog management for admins and product browsing for customers.

**Unit**: Unit 2 - Product Management  
**Stories**: 10 (Stories 2.1-2.5, 3.1-3.5)  
**Dependencies**: Unit 1 (Authentication, shared components, database schema)

---

## Unit 2 Context

### Stories Assigned
**Admin Product Management** (5 stories):
- Story 2.1: Add New Product
- Story 2.2: Edit Existing Product
- Story 2.3: Delete Product
- Story 2.4: View All Products (Admin)
- Story 2.5: Upload Product Images

**Customer Product Discovery** (5 stories):
- Story 3.1: Browse Products
- Story 3.2: Search Products
- Story 3.3: Filter Products
- Story 3.4: Sort Products
- Story 3.5: View Product Details

### Components to Design
- **Pages**: ProductsPage, ProductDetailsPage, AdminProductsPage
- **Components**: ProductCard, ProductGrid, ProductSearch, ProductFilters, ProductSort, ProductForm
- **API Routes**: 6 endpoints (products CRUD, image upload)
- **Services**: ProductService, ImageService
- **Validators**: productValidator

### Key Design Decisions from Unit 1
- ✅ Feature-based organization
- ✅ RESTful API structure
- ✅ Service layer for business logic
- ✅ Zod validation
- ✅ Middleware-based auth
- ✅ Tailwind CSS with dark mode
- ✅ Product model already defined in Prisma schema

---

## Functional Design Questions

### Category 1: Product Data Model & Validation

#### Q1: Product Categories
The Product model has a `category` field. How should categories be managed?

**A) Predefined enum** - Fixed list of categories (Electronics, Clothing, Books, Home, Sports)  
**B) Dynamic categories** - Admin can create/edit categories via separate management  
**C) Free text** - Admin enters category as text (no validation)  
**D) Hierarchical** - Categories with subcategories (e.g., Electronics > Phones)

**Recommendation**: A (Predefined enum) - Simplest for demo, ensures consistency

---

#### Q2: Product Image Storage
Where should product images be stored?

**A) Local filesystem** - Images stored in public/images folder  
**B) Cloud storage (AWS S3)** - Production-ready cloud storage  
**C) Cloud storage (Cloudinary)** - Image CDN with transformations  
**D) Database (Base64)** - Images stored as Base64 in database

**Recommendation**: A (Local filesystem) - Simplest for demo, no external dependencies

---

#### Q3: Product Price Validation
What price validation rules should apply?

**A) Basic** - Price > 0, max 2 decimal places  
**B) Range** - Price between $0.01 and $10,000  
**C) Currency** - Support multiple currencies with conversion  
**D) Dynamic** - Price can vary by customer (wholesale/retail)

**Recommendation**: A (Basic) - Simple validation sufficient for demo

---

#### Q4: Stock Management
How should stock quantity be managed?

**A) Simple** - Single stock quantity field, decremented on order  
**B) Reserved stock** - Track available vs reserved (in carts) stock  
**C) Warehouse** - Multiple warehouse locations with separate stock  
**D) Unlimited** - No stock tracking (always available)

**Recommendation**: A (Simple) - Single quantity field, sufficient for demo

---

### Category 2: Product Search & Filtering

#### Q5: Search Implementation
How should product search work?

**A) Simple substring** - Search name and description with LIKE/contains  
**B) Full-text search** - Use database full-text search capabilities  
**C) Search service** - External search service (Elasticsearch, Algolia)  
**D) Client-side** - Load all products and filter in browser

**Recommendation**: A (Simple substring) - Adequate for small catalogs

---

#### Q6: Filter Combinations
How should multiple filters work together?

**A) AND logic** - All filters must match (category AND price range AND stock)  
**B) OR logic** - Any filter can match  
**C) Mixed** - AND within category, OR across categories  
**D) User choice** - User selects AND/OR logic

**Recommendation**: A (AND logic) - Most intuitive for narrowing results

---

#### Q7: Price Range Filter
How should price range filtering work?

**A) Predefined ranges** - Under $25, $25-$50, $50-$100, Over $100  
**B) Slider** - Min/max slider with dynamic range  
**C) Input fields** - User enters min and max price  
**D) No price filter** - Only sort by price

**Recommendation**: C (Input fields) - Flexible and simple to implement

---

#### Q8: Stock Status Filter
What stock filtering options should be available?

**A) Binary** - In Stock / Out of Stock only  
**B) Threshold** - In Stock / Low Stock / Out of Stock  
**C) Exact quantity** - Filter by specific quantity ranges  
**D) No stock filter** - Show all products regardless of stock

**Recommendation**: A (Binary) - Simple and clear for customers

---

### Category 3: Product Display & Sorting

#### Q9: Product Grid Layout
How should products be displayed on the browse page?

**A) Fixed grid** - 3 columns desktop, 2 tablet, 1 mobile  
**B) Responsive grid** - Auto-fit based on screen size  
**C) List view option** - Toggle between grid and list  
**D) Masonry layout** - Pinterest-style variable height cards

**Recommendation**: A (Fixed grid) - Predictable and clean layout

---

#### Q10: Product Card Information
What information should product cards show?

**A) Minimal** - Image, name, price only  
**B) Standard** - Image, name, price, stock status  
**C) Detailed** - Image, name, price, stock, category, short description  
**D) Rich** - All above + rating, reviews, badges

**Recommendation**: B (Standard) - Balanced information without clutter

---

#### Q11: Default Sort Order
What should be the default product sort order?

**A) Newest first** - Most recently added products  
**B) Price low to high** - Cheapest products first  
**C) Name A-Z** - Alphabetical order  
**D) Featured** - Admin-curated featured products first

**Recommendation**: A (Newest first) - Shows latest inventory

---

#### Q12: Pagination Strategy
How should product pagination work?

**A) Traditional** - Page numbers with prev/next (10 per page)  
**B) Load more** - Button to load next batch  
**C) Infinite scroll** - Auto-load as user scrolls  
**D) Show all** - No pagination (load all products)

**Recommendation**: A (Traditional) - Clear navigation, good for SEO

---

### Category 4: Admin Product Management

#### Q13: Product Form Validation
What validation should the admin product form have?

**A) Basic** - Required fields only  
**B) Comprehensive** - Field-level validation with specific error messages  
**C) Real-time** - Validate as user types  
**D) Submit-only** - Validate only on form submission

**Recommendation**: B (Comprehensive) - Good UX with clear feedback

---

#### Q14: Image Upload UX
How should image upload work in the product form?

**A) Simple file input** - Standard file picker  
**B) Drag and drop** - Drag image or click to upload  
**C) Preview** - Show image preview before upload  
**D) Multiple images** - Support multiple product images

**Recommendation**: C (Preview) - User can verify image before saving

---

#### Q15: Product Deletion Confirmation
How should product deletion be confirmed?

**A) Simple confirm** - Browser confirm() dialog  
**B) Modal dialog** - Custom modal with product details  
**C) Two-step** - Click delete, then confirm button appears  
**D) No confirmation** - Delete immediately (with undo option)

**Recommendation**: B (Modal dialog) - Clear and professional

---

#### Q16: Admin Product List Features
What features should the admin product list have?

**A) Basic table** - Simple table with edit/delete buttons  
**B) Enhanced table** - Sortable columns, search, filters  
**C) Card view** - Same as customer view but with admin actions  
**D) Split view** - List on left, details/edit on right

**Recommendation**: B (Enhanced table) - Efficient for managing many products

---

### Category 5: Product Details Page

#### Q17: Product Details Layout
How should the product details page be structured?

**A) Simple** - Image on left, details on right  
**B) Gallery** - Multiple images with thumbnail carousel  
**C) Tabbed** - Details, specifications, reviews in tabs  
**D) Single column** - Mobile-first vertical layout

**Recommendation**: A (Simple) - Clean and straightforward

---

#### Q18: Add to Cart on Details Page
How should "Add to Cart" work on the product details page?

**A) Direct add** - Click button, item added to cart  
**B) Quantity selector** - Select quantity, then add to cart  
**C) Modal confirmation** - Show modal after adding with cart preview  
**D) Redirect to cart** - Add item and navigate to cart page

**Recommendation**: B (Quantity selector) - Allows adding multiple at once

---

#### Q19: Out of Stock Behavior
How should out-of-stock products be handled on details page?

**A) Hide add to cart** - Button not shown  
**B) Disabled button** - Button shown but disabled with message  
**C) Notify me** - Option to get notified when back in stock  
**D) Show anyway** - Allow adding to cart (backorder)

**Recommendation**: B (Disabled button) - Clear visual feedback

---

#### Q20: Product Details Breadcrumbs
Should the product details page have breadcrumb navigation?

**A) Yes** - Home > Products > Category > Product Name  
**B) Simple back** - Just "Back to Products" link  
**C) No navigation** - Use browser back button  
**D) Category link** - Link to product's category only

**Recommendation**: B (Simple back) - Sufficient for simple navigation

---

## Question Summary

**Total Questions**: 20  
**Categories**: 5 (Data Model, Search/Filter, Display, Admin, Details)

**Next Steps**:
1. User answers all 20 questions
2. Generate functional design artifacts:
   - `domain-entities.md` - Product entity, value objects, enums
   - `business-logic-model.md` - Product workflows, decision points, business rules
   - `business-rules.md` - Detailed business rules with validation
   - `frontend-components.md` - Component specifications with props and state
3. User reviews and approves functional design
4. Proceed to NFR Requirements for Unit 2

---

## User Answers

All questions approved with recommended answers:

- Q1: A (Predefined enum)
- Q2: A (Local filesystem)
- Q3: A (Basic validation)
- Q4: A (Simple quantity)
- Q5: A (Simple substring)
- Q6: A (AND logic)
- Q7: C (Input fields)
- Q8: A (Binary In/Out)
- Q9: A (Fixed grid 3/2/1)
- Q10: B (Standard card info)
- Q11: A (Newest first)
- Q12: A (Traditional pagination)
- Q13: B (Comprehensive validation)
- Q14: C (Preview)
- Q15: B (Modal dialog)
- Q16: B (Enhanced table)
- Q17: A (Simple layout)
- Q18: B (Quantity selector)
- Q19: B (Disabled button)
- Q20: B (Simple back link)

**Plan Status**: Answers Complete - Generating Artifacts  
**Document Version**: 1.1  
**Updated**: 2026-05-21

