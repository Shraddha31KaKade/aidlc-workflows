# NFR Requirements - Unit 2: Product Management

## Overview
This document defines the non-functional requirements for Unit 2 (Product Management), covering performance, scalability, security, reliability, and usability requirements for product catalog management and discovery features.

**Unit**: Unit 2 - Product Management  
**Stories**: 10 (Stories 2.1-2.5, 3.1-3.5)  
**Baseline**: Inherits NFRs from Unit 1

---

## Performance Requirements

### PR-5: Product Page Load Time
**Requirement**: Products browse page must load in < 500ms  
**Rationale**: Fast page loads improve user experience and SEO  
**Measurement**: Time from request to first contentful paint  
**Target**: 95th percentile < 500ms

**Implementation**:
- Database query optimization with indexes
- Pagination to limit data transfer (10 products per page)
- Image optimization (compressed, appropriate sizes)
- Efficient React rendering

---

### PR-6: Product Search Response Time
**Requirement**: Product search must return results in < 500ms  
**Rationale**: Real-time search feel enhances user experience  
**Measurement**: API response time from search request to response  
**Target**: 95th percentile < 500ms

**Implementation**:
- Database indexes on name and description fields
- Debounced search input (300ms delay)
- Efficient LIKE/contains queries with Prisma
- Limit search results to 100 matches

---

### PR-7: Image Upload Performance
**Requirement**: Product image upload must complete in < 5 seconds for 5MB file  
**Rationale**: Reasonable wait time for file upload operation  
**Measurement**: Time from upload start to completion  
**Target**: 95th percentile < 5 seconds

**Implementation**:
- Direct filesystem write (no external API calls)
- Progress indicator for user feedback
- Async upload processing
- File size limit enforcement (5MB max)

---

### PR-8: Filter and Sort Response Time
**Requirement**: Applying filters or sorting must return results in < 500ms  
**Rationale**: Smooth filtering experience without perceived lag  
**Measurement**: API response time from filter/sort request to response  
**Target**: 95th percentile < 500ms

**Implementation**:
- Database indexes on filterable fields (category, price, stock)
- Efficient Prisma where clauses
- Combined filter queries (single database call)
- Pagination to limit result set

---

## Scalability Requirements

### SC-5: Product Catalog Size
**Requirement**: System must support up to 1,000 products  
**Rationale**: Adequate catalog size for demo/small business  
**Measurement**: Total number of products in database  
**Target**: 1,000 products without performance degradation

**Implementation**:
- Pagination for product lists
- Database indexes for efficient queries
- No in-memory caching of all products
- Efficient query patterns

---

### SC-6: Concurrent Product Browsing
**Requirement**: System must support 100 concurrent users browsing products  
**Rationale**: Consistent with Unit 1 baseline  
**Measurement**: Number of simultaneous product page requests  
**Target**: 100 concurrent users with < 500ms response time

**Implementation**:
- Stateless API design
- Database connection pooling (5-10 connections)
- Read-optimized queries
- No session state for browsing

---

### SC-7: Image Storage Capacity
**Requirement**: System must support up to 5GB of product images  
**Rationale**: 1,000 products × 5MB max per image  
**Measurement**: Total size of /public/uploads/products/ directory  
**Target**: 5GB storage capacity

**Implementation**:
- Local filesystem storage
- Unique filenames (UUID-based)
- Image cleanup on product deletion
- No image versioning (single image per product)

---

## Security Requirements

### SEC-16: Admin Product Management Access Control
**Requirement**: Product management routes must require admin role  
**Rationale**: Prevent unauthorized product modifications  
**Enforcement**: adminMiddleware on all admin routes  
**Target**: 100% of admin routes protected

**Implementation**:
- adminMiddleware applied to /admin/products routes
- Role verification on every request
- 403 Forbidden for non-admin users
- Server-side enforcement (not just UI hiding)

**Protected Routes**:
- POST /api/products (create)
- PUT /api/products/[id] (update)
- DELETE /api/products/[id] (delete)
- POST /api/upload/image (upload)

---

### SEC-17: Image Upload Validation
**Requirement**: Uploaded images must be validated for type, size, and content  
**Rationale**: Prevent malicious file uploads  
**Enforcement**: Multi-layer validation  
**Target**: 100% of uploads validated

**Validation Layers**:
1. **File Type**: Only JPEG, PNG, WebP allowed (MIME type check)
2. **File Size**: Maximum 5MB (5,242,880 bytes)
3. **File Extension**: Must match MIME type
4. **Content Validation**: Basic image header validation

**Rejected Files**:
- Executable files (.exe, .sh, .bat)
- Scripts (.js, .php, .py)
- Archives (.zip, .tar, .gz)
- Documents (.pdf, .docx)
- Invalid or corrupted images

---

### SEC-18: Product Data Validation (Defense in Depth)
**Requirement**: Product data must be validated at both client and server layers  
**Rationale**: Prevent invalid data and injection attacks  
**Enforcement**: Zod schemas + database constraints  
**Target**: 100% of inputs validated

**Validation Layers**:
1. **Client-side**: React form validation (immediate feedback)
2. **Server-side**: Zod schema validation (primary security layer)
3. **Database**: Constraints (unique, not null, foreign keys)

**Validated Fields**:
- Name: 1-200 chars, unique
- Description: 1-2000 chars
- Price: > 0, max 2 decimals
- Category: Valid enum value
- Stock: Integer >= 0
- Image URL: Valid URL format

---

### SEC-19: SQL Injection Prevention
**Requirement**: All database queries must use parameterized queries  
**Rationale**: Prevent SQL injection attacks  
**Enforcement**: Prisma ORM (automatic parameterization)  
**Target**: 100% of queries parameterized

**Implementation**:
- All queries use Prisma client
- No raw SQL queries
- User input never concatenated into queries
- Prisma handles escaping automatically

---

### SEC-20: Path Traversal Prevention
**Requirement**: Image file paths must be sanitized to prevent directory traversal  
**Rationale**: Prevent access to files outside upload directory  
**Enforcement**: Filename sanitization + restricted upload directory  
**Target**: 100% of file operations secured

**Implementation**:
- Generate unique filenames (UUID + extension)
- Ignore user-provided filenames
- Restrict uploads to /public/uploads/products/
- Validate file paths before read/write/delete operations

---

## Reliability Requirements

### REL-5: Image Upload Failure Handling
**Requirement**: Image upload failures must be handled gracefully with clear error messages  
**Rationale**: Provide good UX even when uploads fail  
**Enforcement**: Try-catch blocks + user-friendly errors  
**Target**: 100% of upload failures handled

**Failure Scenarios**:
- File too large → "File size exceeds 5MB. Please upload a smaller image."
- Invalid file type → "Invalid file type. Please upload JPEG, PNG, or WebP."
- Filesystem error → "Upload failed. Please try again."
- Network error → "Upload interrupted. Please try again."

**Recovery**:
- Allow immediate retry
- Preserve form data
- No partial uploads left on filesystem

---

### REL-6: Product Data Integrity
**Requirement**: Product data integrity must be ensured at database and application levels  
**Rationale**: Prevent data corruption and inconsistencies  
**Enforcement**: Database constraints + application validation  
**Target**: Zero data integrity violations

**Database Constraints**:
- Primary key (id): UUID, unique, not null
- Unique constraint (name): Prevent duplicate names
- Foreign keys: Maintain referential integrity
- Not null constraints: Required fields enforced
- Check constraints: Price > 0, stock >= 0 (if supported)

**Application Validation**:
- Pre-save validation (Zod schemas)
- Uniqueness checks before insert/update
- Transaction support for multi-step operations
- Rollback on validation failures

---

### REL-7: Image Cleanup on Product Deletion
**Requirement**: Product images must be deleted from filesystem when product is deleted  
**Rationale**: Prevent orphaned files and wasted storage  
**Enforcement**: ImageService.deleteImage() before product deletion  
**Target**: 100% of deleted products have images cleaned up

**Implementation**:
- Delete image file before deleting product record
- Handle missing file gracefully (already deleted)
- Log deletion failures
- Continue with product deletion even if image deletion fails

---

### REL-8: Cascade Delete for Related Data
**Requirement**: Deleting a product must delete related cart items  
**Rationale**: Maintain referential integrity  
**Enforcement**: Database cascade delete  
**Target**: 100% of related data cleaned up

**Cascading Deletes**:
- CartItem records referencing deleted product
- (OrderItem records are preserved for order history)

---

## Availability Requirements

### AV-3: Product Browsing Availability
**Requirement**: Product browsing must be available 24/7  
**Rationale**: Customers should always be able to view products  
**Measurement**: Uptime percentage  
**Target**: 99% uptime

**Implementation**:
- Stateless architecture (no session dependencies)
- Read-only operations (no write locks)
- Database connection pooling
- Health check monitoring

---

## Maintainability Requirements

### MAINT-4: Product Service Modularity
**Requirement**: Product business logic must be encapsulated in ProductService  
**Rationale**: Separation of concerns, testability  
**Enforcement**: Service layer pattern  
**Target**: 100% of business logic in service layer

**Service Responsibilities**:
- Product CRUD operations
- Search and filter logic
- Stock validation
- Data transformation (entity → DTO)

**Not in Service**:
- HTTP request/response handling (API routes)
- Authentication/authorization (middleware)
- Validation schemas (validators)

---

### MAINT-5: Image Service Modularity
**Requirement**: Image operations must be encapsulated in ImageService  
**Rationale**: Reusability, testability, future cloud migration  
**Enforcement**: Service layer pattern  
**Target**: 100% of image operations in ImageService

**Service Responsibilities**:
- Image upload to filesystem
- Image deletion from filesystem
- Filename generation (UUID-based)
- File validation (type, size)
- Path sanitization

---

## Usability Requirements

### US-4: Product Search Usability
**Requirement**: Product search must provide instant feedback with debouncing  
**Rationale**: Smooth search experience without excessive API calls  
**Enforcement**: Debounced input (300ms delay)  
**Target**: < 500ms perceived response time

**Implementation**:
- Debounce search input (300ms)
- Show loading indicator during search
- Display "No results" message if no matches
- Clear search button
- Search persists in URL (shareable, back button works)

---

### US-5: Product Filtering Usability
**Requirement**: Product filters must provide clear visual feedback  
**Rationale**: Users should understand active filters  
**Enforcement**: UI design patterns  
**Target**: 100% of active filters visually indicated

**Implementation**:
- Active filters highlighted
- Filter count badge
- Clear all filters button
- Individual filter clear buttons
- Filter state persists in URL

---

### US-6: Image Upload Usability
**Requirement**: Image upload must show preview and progress  
**Rationale**: User confidence and feedback during upload  
**Enforcement**: UI components  
**Target**: 100% of uploads show feedback

**Implementation**:
- Image preview before upload
- Upload progress indicator
- Success/error messages
- Drag-and-drop support (optional)
- File size and type hints

---

### US-7: Product Form Usability
**Requirement**: Product form must provide field-level validation feedback  
**Rationale**: Help users correct errors immediately  
**Enforcement**: Real-time validation  
**Target**: 100% of fields validated

**Implementation**:
- Inline error messages below fields
- Error styling (red border)
- Success styling (green checkmark)
- Disabled submit button until valid
- Clear error messages (not technical)

---

## NFR Summary

| Category | Requirements | Count |
|----------|-------------|-------|
| Performance | PR-5 to PR-8 | 4 |
| Scalability | SC-5 to SC-7 | 3 |
| Security | SEC-16 to SEC-20 | 5 |
| Reliability | REL-5 to REL-8 | 4 |
| Availability | AV-3 | 1 |
| Maintainability | MAINT-4 to MAINT-5 | 2 |
| Usability | US-4 to US-7 | 4 |
| **Total (Unit 2)** | | **23** |
| **Inherited (Unit 1)** | | **35** |
| **Grand Total** | | **58** |

---

## NFR Traceability to Stories

| Story | NFRs Applied |
|-------|-------------|
| 2.1: Add New Product | SEC-16, SEC-17, SEC-18, REL-6, MAINT-4, MAINT-5, US-6, US-7 |
| 2.2: Edit Existing Product | SEC-16, SEC-17, SEC-18, REL-6, MAINT-4, MAINT-5, US-6, US-7 |
| 2.3: Delete Product | SEC-16, REL-7, REL-8, MAINT-4, MAINT-5 |
| 2.4: View All Products (Admin) | SEC-16, PR-5, SC-5, MAINT-4 |
| 2.5: Upload Product Images | SEC-16, SEC-17, SEC-20, PR-7, REL-5, MAINT-5, US-6 |
| 3.1: Browse Products | PR-5, SC-5, SC-6, AV-3, MAINT-4 |
| 3.2: Search Products | PR-6, SEC-19, MAINT-4, US-4 |
| 3.3: Filter Products | PR-8, SEC-18, SEC-19, MAINT-4, US-5 |
| 3.4: Sort Products | PR-8, SEC-19, MAINT-4 |
| 3.5: View Product Details | PR-5, SC-6, AV-3, MAINT-4 |

---

## Compliance with Security Baseline

**Security Baseline Rules** (from Unit 1):
- ✅ SB-1: Authentication required for admin routes (SEC-16)
- ✅ SB-2: Input validation at all layers (SEC-18)
- ✅ SB-3: SQL injection prevention (SEC-19)
- ✅ SB-4: File upload validation (SEC-17)
- ✅ SB-5: Path traversal prevention (SEC-20)
- ✅ SB-6: Error messages don't leak sensitive info (REL-5)
- ✅ SB-7: HTTPS in production (inherited from Unit 1)
- ✅ SB-8: Security headers (inherited from Unit 1)
- ✅ SB-9: CORS configuration (inherited from Unit 1)
- ✅ SB-10: Password hashing (N/A for Unit 2)
- ✅ SB-11: JWT security (inherited from Unit 1)
- ✅ SB-12: Rate limiting (inherited from Unit 1)
- ✅ SB-13: Logging (inherited from Unit 1)
- ✅ SB-14: Data integrity (REL-6)
- ✅ SB-15: Role-based access control (SEC-16)

**Compliance**: 15/15 rules (100%) ✅

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-21  
**Status**: Complete

